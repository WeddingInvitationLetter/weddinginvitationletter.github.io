import styled from '@emotion/styled';
import data from 'data.json';
import groomPhoto from '@/assets/images/04.jpg';
import bridePhoto from '@/assets/images/03.jpg';

const CoupleIntro = () => {
  const { groom, bride } = data.greeting.host;
  const copy = data.coupleIntro;
  const profiles = [
    {
      role: 'GROOM',
      name: groom.name,
      description: copy.groomDescription,
      photo: groomPhoto,
      alt: '신랑 웨딩 사진',
    },
    {
      role: 'BRIDE',
      name: bride.name,
      description: copy.brideDescription,
      photo: bridePhoto,
      alt: '신부 웨딩 사진',
    },
  ];

  return (
    <Section aria-labelledby="couple-intro-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <Title id="couple-intro-title">{copy.title}</Title>
      <Profiles>
        {profiles.map((profile) => (
          <Profile key={profile.role}>
            <Portrait src={profile.photo} alt={profile.alt} />
            <Role>{profile.role === 'GROOM' ? '신랑' : '신부'}</Role>
            <Name>{profile.name}</Name>
            <Description>{profile.description}</Description>
          </Profile>
        ))}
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

  @media (max-width: 480px) { padding: 58px 28px 62px; }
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

const Profiles = styled.div`
  display: flex;
  flex-direction: column;
  gap: 42px;
  margin-top: 46px;
`;

const Profile = styled.div`
  display: grid;
  grid-template-columns: minmax(110px, 0.78fr) minmax(0, 1.22fr);
  grid-template-rows: auto auto auto;
  column-gap: 20px;
  align-items: center;
  text-align: right;

  &:nth-of-type(even) {
    grid-template-columns: minmax(0, 1.22fr) minmax(110px, 0.78fr);
    text-align: left;
  }

  &:nth-of-type(even) img { grid-column: 2; grid-row: 1 / 4; }
  &:nth-of-type(even) p, &:nth-of-type(even) h3 { grid-column: 1; }

  @media (max-width: 390px) {
    grid-template-columns: minmax(100px, 0.8fr) minmax(0, 1.2fr);
    column-gap: 14px;
  }
`;

const Portrait = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 0.78;
  object-fit: cover;
  object-position: center 30%;
  border-radius: 3px;
  grid-column: 1;
  grid-row: 1 / 4;
`;

const Role = styled.p`
  margin: 0 0 6px;
  color: #92786d;
  font-size: 0.63rem;
  letter-spacing: 0.2em;
  grid-column: 2;
  grid-row: 1;
  align-self: end;
`;

const Name = styled.p`
  margin: 0 0 10px;
  color: #332c29;
  font-family: HSSanTokki20-Regular, serif;
  font-size: 1.45rem;
  grid-column: 2;
  grid-row: 2;
`;

const Description = styled.p`
  margin: 8px 0 0;
  color: #665e58;
  font-size: 0.78rem;
  line-height: 1.85;
  word-break: keep-all;
  white-space: pre-line;
  grid-column: 2;
  grid-row: 3;
`;
