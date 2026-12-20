import styled from '@emotion/styled';
import data from 'data.json';
import mainImg from '@/assets/images/05.jpg'

const Main = () => {
  const { greeting } = data;
  return (
    <div>
      <MainImg src={mainImg} />
      <MainTitle>{greeting.title}</MainTitle>
      <SubTitle>{greeting.eventDetail}</SubTitle>
    </div>
  );
};

export default Main;

const MainImg = styled.img`
  display: block;
  border-radius: 4px;
  width: 100%;
  max-width: 450px;
  aspect-ratio: 1 / 1.03;
  object-fit: cover;
`;

const MainTitle = styled.p`
  font-family: HSSanTokki20-Regular, serif;
  font-size: 2rem;
  color: #332c29;
  line-height: 120%;
  margin: 28px 0 12px;
  white-space: pre-line;
`;

const SubTitle = styled.p`
  font-size: 1.1rem;
  color: #746862;
  line-height: 140%;
  margin: 0;
  white-space: pre-line;
`;
