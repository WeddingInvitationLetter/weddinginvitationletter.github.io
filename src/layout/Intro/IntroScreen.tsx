import styled from '@emotion/styled';
import type { TransitionEvent } from 'react';
import data from 'data.json';
import mainImg from '@/assets/images/05.jpg';

type IntroScreenProps = {
  isExiting: boolean;
  onEnter: () => void;
  onExitComplete: (event: TransitionEvent<HTMLElement>) => void;
};

const IntroScreen = ({ isExiting, onEnter, onExitComplete }: IntroScreenProps) => {
  const { greeting } = data;

  return (
    <Screen $isExiting={isExiting} onTransitionEnd={onExitComplete}>
      <Backdrop src={mainImg} alt="" />
      <Shade />
      <Content $isExiting={isExiting}>
        <Eyebrow>THE WEDDING DAY</Eyebrow>
        <Title>{greeting.title}</Title>
        <Rule />
        <Details>{greeting.eventDetail}</Details>
        <EnterButton type="button" onClick={onEnter} disabled={isExiting}>
          청첩장 열기 <span aria-hidden="true">↓</span>
        </EnterButton>
        <Footnote>두 사람의 소중한 날에 초대합니다</Footnote>
      </Content>
    </Screen>
  );
};

export default IntroScreen;

const Screen = styled.main<{ $isExiting: boolean }>`
  position: fixed;
  z-index: 1000;
  inset: 0;
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
  box-sizing: border-box;
  padding: 30px 24px;
  display: grid;
  place-items: center;
  overflow: hidden;
  color: #fffaf4;
  background: #3c302c;
  opacity: ${(props) => (props.$isExiting ? 0 : 1)};
  transform: ${(props) => (props.$isExiting ? 'scale(1.045)' : 'scale(1)')};
  transition: opacity 850ms ease, transform 1100ms cubic-bezier(0.2, 0.7, 0.2, 1);
`;

const Backdrop = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 43%;
  animation: slow-zoom 12s ease-out both;

  @keyframes slow-zoom {
    from { transform: scale(1.1); }
    to { transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(29, 24, 22, 0.05) 0%, rgba(29, 24, 22, 0.2) 34%, rgba(29, 24, 22, 0.75) 100%);
`;

const Content = styled.div<{ $isExiting: boolean }>`
  position: relative;
  z-index: 1;
  width: min(100%, 500px);
  padding: 24px 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  opacity: ${(props) => (props.$isExiting ? 0 : 1)};
  transform: ${(props) => (props.$isExiting ? 'translateY(-20px)' : 'translateY(0)')};
  transition: opacity 450ms ease, transform 650ms ease;

  & > * {
    animation: rise-in 850ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
  & > :nth-child(2) { animation-delay: 120ms; }
  & > :nth-child(3) { animation-delay: 220ms; }
  & > :nth-child(4) { animation-delay: 300ms; }
  & > :nth-child(5) { animation-delay: 420ms; }
  & > :nth-child(6) { animation-delay: 520ms; }

  @keyframes rise-in {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    & > * { animation: none; }
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 18px;
  color: rgba(255, 250, 244, 0.82);
  font-size: 0.7rem;
  letter-spacing: 0.28em;
`;

const Title = styled.p`
  margin: 0 0 22px;
  font-family: HSSanTokki20-Regular, serif;
  font-size: clamp(2rem, 8vw, 3.15rem);
  line-height: 1.4;
  white-space: pre-line;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.25);
`;

const Rule = styled.div`
  width: 42px;
  height: 1px;
  margin-bottom: 18px;
  background: rgba(255, 250, 244, 0.75);
`;

const Details = styled.p`
  margin: 0;
  color: rgba(255, 250, 244, 0.92);
  font-size: 0.94rem;
  line-height: 1.85;
  white-space: pre-line;
`;

const EnterButton = styled.button`
  margin-top: 34px;
  min-width: 190px;
  padding: 14px 22px;
  border: 1px solid rgba(255, 250, 244, 0.75);
  border-radius: 999px;
  background: rgba(255, 250, 244, 0.12);
  color: #fffaf4;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background 200ms ease, transform 200ms ease;

  span { margin-left: 8px; }
  &:hover:not(:disabled) { background: rgba(255, 250, 244, 0.24); transform: translateY(-2px); }
  &:focus-visible { outline: 3px solid #fffaf4; outline-offset: 4px; }
  &:disabled { cursor: default; }
`;

const Footnote = styled.p`
  margin: 14px 0 0;
  color: rgba(255, 250, 244, 0.76);
  font-size: 0.75rem;
`;
