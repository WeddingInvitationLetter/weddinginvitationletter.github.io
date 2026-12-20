import styled from '@emotion/styled';
import data from 'data.json';
import groomPhoto from '@/assets/images/04.jpg';
import bridePhoto from '@/assets/images/03.jpg';

const CoupleIntro = () => {
  const { groom, bride } = data.greeting.host;

  return (
    <Section aria-labelledby="couple-intro-title">
      <Eyebrow>THE TWO OF US</Eyebrow>
      <Title id="couple-intro-title">함께 걸어갈 두 사람</Title>
      <Lead>서로의 하루에 가장 가까운 사람이 되어<br />새로운 시작을 맞이합니다.</Lead>
      <Profiles>
        <Profile>
          <Portrait src={groomPhoto} alt="신랑 웨딩 사진" />
          <Role>GROOM</Role>
          <Name>{groom.name}</Name>
        </Profile>
        <Profile>
          <Portrait src={bridePhoto} alt="신부 웨딩 사진" />
          <Role>BRIDE</Role>
          <Name>{bride.name}</Name>
        </Profile>
      </Profiles>
    </Section>
  );
};

export default CoupleIntro;

const Section = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 68px 30px 72px;
  text-align: center;

  @media (max-width: 480px) { padding: 58px 22px 62px; }
`;

const Eyebrow = styled.p`
  margin: 0 0 14px;
  color: #92786d;
  font-size: 0.67rem;
  letter-spacing: 0.24em;
`;

const Title = styled.h2`
  margin: 0;
  color: #332c29;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.8rem;
  font-weight: 400;
`;

const Lead = styled.p`
  margin: 18px 0 34px;
  color: #746862;
  font-size: 0.92rem;
  line-height: 1.9;
`;

const Profiles = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
`;

const Profile = styled.div`
  min-width: 0;
`;

const Portrait = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 0.78;
  object-fit: cover;
  object-position: center 30%;
  border-radius: 3px;
`;

const Role = styled.p`
  margin: 17px 0 6px;
  color: #92786d;
  font-size: 0.63rem;
  letter-spacing: 0.2em;
`;

const Name = styled.p`
  margin: 0;
  color: #332c29;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.45rem;
`;
