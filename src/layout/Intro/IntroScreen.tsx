import styled from '@emotion/styled';
import data from 'data.json';
import mainImg from '@/assets/images/05.jpg';

type IntroScreenProps = {
  onEnter: () => void;
};

const IntroScreen = ({ onEnter }: IntroScreenProps) => {
  const { greeting } = data;

  return (
    <Screen>
      <Card>
        <Eyebrow>WEDDING INVITATION</Eyebrow>
        <Photo src={mainImg} alt="신랑 신부의 웨딩 사진" />
        <Title>{greeting.title}</Title>
        <Details>{greeting.eventDetail}</Details>
        <EnterButton type="button" onClick={onEnter}>
          청첩장 열기 <span aria-hidden="true">→</span>
        </EnterButton>
        <Footnote>두 사람의 소중한 날에 초대합니다</Footnote>
      </Card>
    </Screen>
  );
};

export default IntroScreen;

const Screen = styled.main`
  min-height: 100svh;
  width: 100%;
  box-sizing: border-box;
  padding: 24px;
  display: grid;
  place-items: center;
  background: #e0e7d9;
`;

const Card = styled.div`
  width: min(100%, 430px);
  box-sizing: border-box;
  padding: 34px 28px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fffdf9;
  color: #2f2120;
  box-shadow: 0 18px 60px rgba(47, 33, 32, 0.12);
  animation: appear 500ms ease both;

  @keyframes appear {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 20px;
  color: #9a796f;
  font-size: 0.68rem;
  letter-spacing: 0.22em;
`;

const Photo = styled.img`
  display: block;
  width: min(100%, 320px);
  max-height: min(45svh, 390px);
  object-fit: cover;
  object-position: center 40%;
  border-radius: 180px 180px 0 0;
`;

const Title = styled.p`
  margin: 24px 0 8px;
  font-family: HSSanTokki20-Regular, serif;
  font-size: clamp(1.65rem, 7vw, 2.15rem);
  line-height: 1.35;
  white-space: pre-line;
`;

const Details = styled.p`
  margin: 0;
  color: #6d5c57;
  font-size: 0.94rem;
  line-height: 1.7;
  white-space: pre-line;
`;

const EnterButton = styled.button`
  margin-top: 26px;
  min-width: 190px;
  padding: 13px 20px;
  border: 0;
  border-radius: 999px;
  background: #e88ca6;
  color: white;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;

  span { margin-left: 8px; }
  &:hover { background: #d97894; transform: translateY(-1px); }
  &:focus-visible { outline: 3px solid #8b5969; outline-offset: 3px; }
`;

const Footnote = styled.p`
  margin: 14px 0 0;
  color: #9a8c86;
  font-size: 0.75rem;
`;
