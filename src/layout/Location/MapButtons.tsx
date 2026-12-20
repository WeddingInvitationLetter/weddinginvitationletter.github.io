import styled from '@emotion/styled';
import data from 'data.json';
import Button from '@/components/Button.tsx';

const MapButtons = () => {
  const { naverMap, kakaoMap } = data.mapInfo;

  return (
    <MapButtonWrapper>
      {naverMap && <Button onClick={() => window.open(naverMap, '_blank', 'noopener,noreferrer')}>네이버 지도</Button>}
      {kakaoMap && <Button onClick={() => window.open(kakaoMap, '_blank', 'noopener,noreferrer')}>카카오맵</Button>}
    </MapButtonWrapper>
  );
};

export default MapButtons;

const MapButtonWrapper = styled.div`
  margin: 8px;
  display: flex;
  gap: 8px;
  justify-content: center;
`;
