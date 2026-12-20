import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import data from 'data.json';

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

const Countdown = () => {
  const dateValue = data.greeting.date;
  const targetDate = dateValue ? new Date(dateValue) : null;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (!targetDate || Number.isNaN(targetDate.getTime())) return null;

  const dateParts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Seoul',
  }).formatToParts(targetDate);
  const part = (type: Intl.DateTimeFormatPartTypes) => dateParts.find((item) => item.type === type)?.value ?? '';
  const year = Number(part('year'));
  const month = Number(part('month'));
  const day = Number(part('day'));
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [...Array(firstWeekday).fill(0), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  const remaining = Math.max(0, targetDate.getTime() - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const dateLabel = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: 'Asia/Seoul',
  }).format(targetDate);

  return (
    <Section aria-labelledby="countdown-title">
      <Eyebrow>COUNTDOWN</Eyebrow>
      <Title id="countdown-title">우리의 날까지</Title>
      <DateLabel>{dateLabel}</DateLabel>
      <Calendar aria-label={`${year}년 ${month}월 달력`}>
        {weekdays.map((weekday, index) => (
          <Weekday key={weekday} $isSunday={index === 0}>{weekday}</Weekday>
        ))}
        {cells.map((calendarDay, index) => calendarDay === 0
          ? <EmptyDay key={`empty-${index}`} aria-hidden="true" />
          : <Day key={calendarDay} $isWeddingDay={calendarDay === day} aria-label={calendarDay === day ? `${calendarDay}일 예식일` : `${calendarDay}일`}>
              {calendarDay}
            </Day>)}
      </Calendar>
      <CountdownLine>
        {remaining > 0 ? <><strong>{days}</strong>일 <strong>{hours}</strong>시간 <strong>{minutes}</strong>분 <strong>{seconds}</strong>초</> : '오늘, 두 사람의 날입니다'}
      </CountdownLine>
      <Caption>기다려 주셔서 고맙습니다.</Caption>
    </Section>
  );
};

export default Countdown;

const Section = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 58px 28px 62px;
  background: #f7f5f1;
  text-align: center;

  @media (max-width: 480px) { padding: 50px 26px 54px; }
`;

const Eyebrow = styled.p`
  margin: 0 0 12px;
  color: #92786d;
  font-size: 0.65rem;
  letter-spacing: 0.22em;
`;

const Title = styled.h2`
  margin: 0;
  color: #332c29;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.7rem;
  font-weight: 400;
`;

const DateLabel = styled.p`
  margin: 12px 0 24px;
  color: #746862;
  font-size: 0.86rem;
`;

const Calendar = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px 2px;
  max-width: 350px;
  margin: 0 auto;
`;

const Weekday = styled.div<{ $isSunday: boolean }>`
  display: grid;
  height: 34px;
  place-items: center;
  color: ${(props) => (props.$isSunday ? '#a77e78' : '#887e77')};
  font-size: 0.76rem;
`;

const EmptyDay = styled.div`
  height: 38px;
`;

const Day = styled.div<{ $isWeddingDay: boolean }>`
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  justify-self: center;
  border-radius: 50%;
  background: ${(props) => (props.$isWeddingDay ? '#92786d' : 'transparent')};
  color: ${(props) => (props.$isWeddingDay ? '#fffefa' : '#514943')};
  font-size: 0.8rem;
  font-weight: ${(props) => (props.$isWeddingDay ? 600 : 400)};
`;

const CountdownLine = styled.p`
  margin: 25px 0 0;
  color: #746862;
  font-size: clamp(0.75rem, 3.6vw, 0.9rem);
  white-space: nowrap;

  strong {
    color: #332c29;
    font-size: 1.08em;
    font-weight: 600;
  }
`;

const Caption = styled.p`
  margin: 9px 0 0;
  color: #a0968e;
  font-size: 0.73rem;
`;
