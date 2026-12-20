import styled from '@emotion/styled';
import data from 'data.json';
import mainImg from '@/assets/images/01.jpg';

const Main = () => {
  const { greeting } = data;
  const date = greeting.date ? new Date(greeting.date) : null;
  const dateLabel = date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
        timeZone: 'Asia/Seoul',
      }).format(date)
    : greeting.eventDetail.split('\n')[0];

  return (
    <Hero>
      <HeroImage src={mainImg} alt="웨딩 촬영 중인 신랑과 신부" />
      <HeroShade />
      <HeroCopy>
        <Eyebrow>WE ARE GETTING MARRIED</Eyebrow>
        <Title>결혼합니다</Title>
        <Names>{greeting.host.groom.name} <span>·</span> {greeting.host.bride.name}</Names>
        <Rule />
        <DateText>{dateLabel}</DateText>
        <Venue>{data.mapInfo.address1}</Venue>
      </HeroCopy>
      <ScrollHint aria-hidden="true"><span />SCROLL</ScrollHint>
    </Hero>
  );
};

export default Main;

const Hero = styled.section`
  position: relative;
  height: min(82svh, 760px);
  min-height: 540px;
  overflow: hidden;
  background: #5b514b;
`;

const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  animation: hero-arrive 1.4s ease both;

  @keyframes hero-arrive {
    from { transform: scale(1.035); }
    to { transform: scale(1); }
  }
`;

const HeroShade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(31, 27, 24, 0.04) 25%, rgba(31, 27, 24, 0.16) 48%, rgba(31, 27, 24, 0.72) 100%);
`;

const HeroCopy = styled.div`
  position: absolute;
  right: 28px;
  bottom: 92px;
  left: 28px;
  color: #fffefa;
  text-align: center;
  animation: copy-arrive 800ms 120ms ease both;

  @keyframes copy-arrive {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 16px;
  font-size: 0.7rem;
  letter-spacing: 0.26em;
`;

const Title = styled.h1`
  margin: 0;
  font-family: HSSanTokki20-Regular, serif;
  font-size: clamp(2.8rem, 12vw, 4.4rem);
  font-weight: 400;
  line-height: 1.18;
  text-shadow: 0 2px 22px rgba(0, 0, 0, 0.22);
`;

const Names = styled.p`
  margin: 14px 0 0;
  font-size: 1rem;
  letter-spacing: 0.06em;

  span { margin: 0 8px; opacity: 0.7; }
`;

const Rule = styled.div`
  width: 34px;
  height: 1px;
  margin: 22px auto 16px;
  background: rgba(255, 254, 250, 0.72);
`;

const DateText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  letter-spacing: 0.04em;
`;

const Venue = styled.p`
  margin: 7px 0 0;
  color: rgba(255, 254, 250, 0.82);
  font-size: 0.82rem;
`;

const ScrollHint = styled.div`
  position: absolute;
  bottom: 25px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 9px;
  color: rgba(255, 254, 250, 0.8);
  font-size: 0.58rem;
  letter-spacing: 0.2em;
  transform: translateX(-50%);

  span {
    display: block;
    width: 1px;
    height: 24px;
    background: rgba(255, 254, 250, 0.65);
  }
`;
