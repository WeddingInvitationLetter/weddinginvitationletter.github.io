import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import data from 'data.json';
import mainImg from '@/assets/images/01.jpg';

const Main = () => {
  const { greeting } = data;
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / 340)));
        frame = 0;
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const date = greeting.date ? new Date(greeting.date) : null;
  const timeLabel = date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat('ko-KR', {
        hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Seoul',
      }).format(date)
    : '';
  const dateLabel = date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
        timeZone: 'Asia/Seoul',
      }).format(date)
    : greeting.eventDetail.split('\n')[0];

  return (
    <Hero>
      <PhotoStage>
        <Photo
          src={mainImg}
          alt="웨딩 촬영 중인 신랑과 신부"
          style={{ height: `max(420px, calc(min(100svh, 900px) - ${scrollProgress * 250}px))` }}
        />
        <HeroShade />
        <HeroCopy style={{ transform: `translateY(-${scrollProgress * 28}px)` }}>
          <Eyebrow>WE ARE GETTING MARRIED</Eyebrow>
          <Title>결혼합니다</Title>
          <Names>{greeting.host.groom.name} <span>·</span> {greeting.host.bride.name}</Names>
          <Rule />
          <DateText>{dateLabel}{timeLabel ? ` · ${timeLabel}` : ''}</DateText>
          <Venue>{data.mapInfo.address1}</Venue>
        </HeroCopy>
        <ScrollHint $isHidden={scrollProgress > 0.35} aria-hidden="true">
          <span />SCROLL
        </ScrollHint>
      </PhotoStage>
    </Hero>
  );
};

export default Main;

const Hero = styled.section`
  position: relative;
  overflow: visible;
  background: #fffefa;
`;

const PhotoStage = styled.div`
  position: relative;
  overflow: hidden;
`;

const Photo = styled.img`
  position: relative;
  z-index: 0;
  display: block;
  width: 100%;
  object-fit: cover;
  object-position: center 42%;
  transition: height 90ms linear;
`;

const HeroShade = styled.div`
  position: absolute;
  z-index: 1;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(31, 27, 24, 0.03) 22%, rgba(31, 27, 24, 0.12) 48%, rgba(31, 27, 24, 0.7) 100%);
`;

const HeroCopy = styled.div`
  position: absolute;
  z-index: 2;
  right: 24px;
  bottom: calc(34px + env(safe-area-inset-bottom, 0px));
  left: 24px;
  box-sizing: border-box;
  color: #fffefa;
  text-align: center;
  transition: transform 90ms linear;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.28);
`;

const Eyebrow = styled.p`
  margin: 0 0 12px;
  color: rgba(255, 254, 250, 0.84);
  font-size: 0.67rem;
  letter-spacing: 0.24em;
`;

const Title = styled.h1`
  margin: 0;
  font-family: HSSanTokki20-Regular, serif;
  font-size: clamp(2.5rem, 10vw, 3.7rem);
  font-weight: 400;
  line-height: 1.2;
`;

const Names = styled.p`
  margin: 12px 0 0;
  color: rgba(255, 254, 250, 0.92);
  font-size: 0.96rem;
  letter-spacing: 0.04em;

  span { margin: 0 8px; color: rgba(255, 254, 250, 0.7); }
`;

const Rule = styled.div`
  width: 32px;
  height: 1px;
  margin: 19px auto 14px;
  background: rgba(255, 254, 250, 0.72);
`;

const DateText = styled.p`
  margin: 0;
  color: #fffefa;
  font-size: 0.87rem;
`;

const Venue = styled.p`
  margin: 7px 0 0;
  color: rgba(255, 254, 250, 0.82);
  font-size: 0.8rem;
`;

const ScrollHint = styled.div<{ $isHidden: boolean }>`
  position: absolute;
  z-index: 2;
  right: 18px;
  top: 22px;
  display: flex;
  align-items: center;
  gap: 7px;
  color: #fffefa;
  font-size: 0.55rem;
  letter-spacing: 0.18em;
  opacity: ${(props) => (props.$isHidden ? 0 : 0.9)};
  transition: opacity 180ms ease;

  span {
    display: block;
    width: 1px;
    height: 19px;
    background: currentColor;
  }
`;
