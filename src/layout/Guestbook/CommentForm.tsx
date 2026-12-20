import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import {
  onValue,
  push,
  ref,
} from 'firebase/database';
import { signInAnonymously } from 'firebase/auth';
import { firebaseAuth, firebaseConfigured, realtimeDb } from '../../firebase.ts';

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
  const [messageCount, setMessageCount] = useState<number | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!realtimeDb) return;

    return onValue(
      ref(realtimeDb, 'guestbook'),
      (snapshot) => {
        let count = 0;
        snapshot.forEach(() => { count += 1; });
        setMessageCount(count);
      },
      () => setMessageCount(null),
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

  return (
    <>
      {messageCount !== null && (
        <MessageCount aria-live="polite">지금까지 {messageCount}개의 축하 메시지가 남겨졌어요.</MessageCount>
      )}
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
      {status && <Status role="status">{status}</Status>}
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

const MessageCount = styled.p`
  margin: 0 0 14px;
  color: #92786d;
  font-size: 0.82rem;
  text-align: center;
`;

export default CommentForm;
