import { useState } from 'react';
import styled from '@emotion/styled';

type Message = { name: string; message: string; createdAt: string };
const STORAGE_KEY = 'wedding-invitation-guestbook';

const readMessages = (): Message[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Message[];
  } catch {
    return [];
  }
};

const CommentForm = () => {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>(readMessages);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert('이름과 메시지를 채워주세요. 🥹');
    } else {
      const next = [{ name: name.trim(), message: message.trim(), createdAt: new Date().toLocaleDateString('ko-KR') }, ...messages];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setMessages(next);
      setName('');
      setMessage('');
    }
  };

  return (
    <>
      <FormWrapper onSubmit={handleSubmit}>
        <NameInput
          placeholder="이름"
          aria-label="이름"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <MessageInput
          placeholder="메시지"
          aria-label="메시지"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <SubmitButton type="submit">등록</SubmitButton>
      </FormWrapper>
      <LocalNotice>축하 메시지는 현재 사용 중인 기기에만 저장됩니다.</LocalNotice>
      <MessageList>
        {messages.map((item, index) => (
          <MessageItem key={`${item.createdAt}-${index}`}>
            <MessageHeading>
              {item.name}
              <MessageDate>{item.createdAt}</MessageDate>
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
`;

const LocalNotice = styled.p`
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
