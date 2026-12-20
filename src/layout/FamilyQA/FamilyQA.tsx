import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { createPortal } from 'react-dom';

const FamilyQA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <Section aria-labelledby="family-qa-title">
        <Eyebrow>WHY A FAMILY CEREMONY</Eyebrow>
        <Title id="family-qa-title">가족식으로 준비한 이유</Title>
        <Question>저희가 가족식을 선택한 이유가 궁금하신가요?</Question>
        <OpenButton type="button" onClick={() => setIsOpen(true)}>
          우리의 이야기를 들려드릴게요 <span aria-hidden="true">↗</span>
        </OpenButton>
      </Section>

      {isOpen && createPortal(
        <Backdrop role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}>
          <Dialog role="dialog" aria-modal="true" aria-labelledby="family-answer-title">
            <CloseButton ref={closeButtonRef} type="button" aria-label="닫기" onClick={() => setIsOpen(false)}>
              ×
            </CloseButton>
            <DialogEyebrow>OUR ANSWER</DialogEyebrow>
            <DialogTitle id="family-answer-title">가족식으로 준비한 이유</DialogTitle>
            <Divider />
            <QuestionLabel>Q.</QuestionLabel>
            <QuestionText>가족들과 조용히 예식을 올리기로 한 이유는 무엇인가요?</QuestionText>
            <AnswerLabel>A.</AnswerLabel>
            <Answer>
              저희 두 사람이 새 출발의 첫걸음을 내딛습니다. 고마운 분들을 모시고
              기쁨을 나누는 것이 도리이지만 가족들과 함께하는 조용한 결혼식을 올립니다.
              함께 모시지 못한 점 깊은 양해를 구합니다. 앞으로 함께 걸어갈 저희의 시작을
              축복해주시면 행복하게 잘 사는 모습으로 보답하겠습니다.
            </Answer>
          </Dialog>
        </Backdrop>,
        document.body,
      )}
    </>
  );
};

export default FamilyQA;

const Section = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 58px 30px 64px;
  background: #f7f5f1;
  text-align: center;

  @media (max-width: 480px) { padding: 50px 28px 56px; }
`;

const Eyebrow = styled.p`
  margin: 0 0 14px;
  color: #92786d;
  font-size: 0.66rem;
  letter-spacing: 0.22em;
`;

const Title = styled.h2`
  margin: 0;
  color: #332c29;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.7rem;
  font-weight: 400;
`;

const Question = styled.p`
  margin: 18px 0 22px;
  color: #746862;
  font-size: 0.9rem;
  line-height: 1.7;
`;

const OpenButton = styled.button`
  padding: 13px 18px;
  border: 1px solid #d9cec5;
  border-radius: 2px;
  background: transparent;
  color: #66564e;
  font: inherit;
  font-size: 0.83rem;
  cursor: pointer;

  span { margin-left: 12px; }
  &:hover { background: #fffefa; }
  &:focus-visible { outline: 2px solid #92786d; outline-offset: 3px; }
`;

const Backdrop = styled.div`
  position: fixed;
  z-index: 2000;
  inset: 0;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  padding: 22px;
  background: rgba(37, 31, 28, 0.54);
  backdrop-filter: blur(4px);
  animation: fade-in 180ms ease both;

  @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
`;

const Dialog = styled.div`
  position: relative;
  width: min(100%, 410px);
  box-sizing: border-box;
  padding: 52px 32px 38px;
  background: #fffefa;
  color: #332c29;
  text-align: center;
  box-shadow: 0 24px 70px rgba(25, 20, 18, 0.22);
  animation: rise-in 240ms cubic-bezier(0.2, 0.7, 0.2, 1) both;

  @keyframes rise-in {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  @media (max-width: 480px) { padding: 48px 24px 32px; }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: 0;
  background: transparent;
  color: #746862;
  font: inherit;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
`;

const DialogEyebrow = styled.p`
  margin: 0 0 12px;
  color: #92786d;
  font-size: 0.64rem;
  letter-spacing: 0.22em;
`;

const DialogTitle = styled.h2`
  margin: 0;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.55rem;
  font-weight: 400;
`;

const Divider = styled.div`
  width: 34px;
  height: 1px;
  margin: 24px auto;
  background: #cbbab0;
`;

const QuestionLabel = styled.p`
  margin: 0 0 8px;
  color: #92786d;
  font-family: Georgia, serif;
  font-size: 1.2rem;
`;

const QuestionText = styled.p`
  margin: 0;
  color: #332c29;
  font-size: 0.97rem;
  font-weight: 600;
  line-height: 1.7;
`;

const AnswerLabel = styled(QuestionLabel)`
  margin-top: 26px;
`;

const Answer = styled.p`
  margin: 0;
  color: #665e58;
  font-size: 0.9rem;
  line-height: 2;
  word-break: keep-all;
`;
