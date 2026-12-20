import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import {
  limitToLast,
  onValue,
  orderByChild,
  push,
  query,
  ref,
} from 'firebase/database';
import { signInAnonymously } from 'firebase/auth';
import { firebaseAuth, firebaseConfigured, realtimeDb } from '../../firebase.ts';

type Message = { id: string; name: string; message: string; createdAt: number };

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailConfigured = Object.values(emailConfig).every(Boolean);

const CommentForm = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!realtimeDb) return;

    const messagesQuery = query(
      ref(realtimeDb, 'guestbook'),
      orderByChild('createdAt'),
      limitToLast(100),
    );

    return onValue(
      messagesQuery,
      (snapshot) => {
        const next: Message[] = [];
        snapshot.forEach((child) => {
          const value = child.val() as Omit<Message, 'id'>;
          if (child.key && value?.name && value?.message && value?.createdAt) {
            next.push({ id: child.key, ...value });
          }
        });
        setMessages(next.sort((a, b) => b.createdAt - a.createdAt));
      },
      () => setStatus('방명록을 불러오지 못했습니다. Firebase 설정과 데이터베이스 규칙을 확인해 주세요.'),
    );
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (website) return;

    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setStatus('이름과 메시지를 입력해 주세요.');
      return;
    }
    if (cleanName.length > 40 || cleanMessage.length > 500) {
      setStatus('이름은 40자, 메시지는 500자 이내로 입력해 주세요.');
      return;
    }
    if (!firebaseConfigured || !firebaseAuth || !realtimeDb) {
      setStatus('방명록 저장 설정이 준비되지 않았습니다. GitHub Actions의 Firebase 변수를 확인해 주세요.');
      return;
    }

    setIsSending(true);
    setStatus('');
    try {
      if (!firebaseAuth.currentUser) await signInAnonymously(firebaseAuth);
      const createdAt = Date.now();
      await push(ref(realtimeDb, 'guestbook'), {
        name: cleanName,
        message: cleanMessage,
        createdAt,
      });

      if (!emailConfigured) {
        setStatus('메시지는 방명록에 등록됐습니다. 이메일 설정이 없어 알림은 전달되지 않았습니다.');
      } else try {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailConfig.serviceId,
            template_id: emailConfig.templateId,
            user_id: emailConfig.publicKey,
            template_params: {
              from_name: cleanName,
              message: cleanMessage,
              sent_at: new Date(createdAt).toLocaleString('ko-KR'),
            },
          }),
        });
        if (!response.ok) throw new Error('EmailJS request failed');
        setStatus('메시지를 등록하고 신랑·신부에게 전달했습니다. 💌');
      } catch {
        setStatus('메시지는 공개 방명록에 등록됐지만 이메일 알림은 보내지 못했습니다.');
      }

      setName('');
      setMessage('');
    } catch {
      setStatus('메시지를 등록하지 못했습니다. Firebase 설정과 보안 규칙을 확인해 주세요.');
    } finally {
      setIsSending(false);
    }
  };

  const isFirebaseReady = firebaseConfigured && Boolean(realtimeDb);
  const readyMessage = isFirebaseReady
    ? emailConfigured
      ? '등록한 메시지는 모든 방문자에게 보이며 신랑·신부에게 이메일로 전달됩니다.'
      : '등록한 메시지는 모든 방문자에게 표시됩니다. 이메일 알림 설정은 아직 필요합니다.'
    : '이름과 메시지를 입력할 수 있습니다. 등록을 위해서는 Firebase 설정이 필요합니다.';

  return (
    <>
      <FormWrapper onSubmit={handleSubmit}>
        <NameInput
          placeholder="이름"
          aria-label="이름"
          type="text"
          maxLength={40}
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={isSending}
        />
        <MessageInput
          placeholder="메시지"
          aria-label="메시지"
          maxLength={500}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          disabled={isSending}
        />
        <Honeypot
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
        <SubmitButton type="submit" disabled={isSending}>
          {isSending ? '등록 중…' : '등록'}
        </SubmitButton>
      </FormWrapper>
      <Status role="status">
        {status ||
          readyMessage}
      </Status>
      <MessageList aria-live="polite">
        {messages.map((item) => (
          <MessageItem key={item.id}>
            <MessageHeading>
              {item.name}
              <MessageDate>{new Date(item.createdAt).toLocaleDateString('ko-KR')}</MessageDate>
            </MessageHeading>
            <MessageText>{item.message}</MessageText>
          </MessageItem>
        ))}
      </MessageList>
    </>
  );
};

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: visible;
  align-items: center;
`;

const NameInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  border-radius: 4px;
  padding: 4px;
  font-size: 1rem;
  line-height: 1;
  outline: none;
  border: 1px solid #ccc;
  font-family: inherit;
  font-weight: 300;
`;

const MessageInput = styled.textarea`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border-radius: 4px;
  padding: 4px;
  font-size: 1rem;
  line-height: 1.5;
  outline: none;
  border: 1px solid #ccc;
  resize: none;
  font-family: inherit;
  font-weight: 300;
`;

const Honeypot = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 1rem;
  line-height: 1.5;
  border: 1px solid lightgray;
  background-color: white;
  font-family: inherit;
  font-weight: inherit;
  color: inherit;
  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
`;

const Status = styled.p`
  margin: 8px 0;
  color: #867b78;
  font-size: 0.8rem;
`;

const MessageList = styled.div`
  width: 100%;
`;

const MessageItem = styled.article`
  padding: 12px 4px;
  border-bottom: 1px solid #eadfdd;
`;

const MessageHeading = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: 600;
`;

const MessageDate = styled.span`
  color: #948985;
  font-size: 0.8rem;
  font-weight: 400;
`;

const MessageText = styled.p`
  margin: 6px 0 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export default CommentForm;
