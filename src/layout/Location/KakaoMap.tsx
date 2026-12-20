import { Map, MapMarker, useKakaoLoader } from 'react-kakao-maps-sdk';
import styled from '@emotion/styled';
import data from 'data.json';

const KakaoMap = () => {
  const appKey = import.meta.env.VITE_APP_KAKAOMAP_JAVASCRIPT_KEY;

  if (!appKey) {
    return <MapNotice>카카오맵 키를 설정하면 지도가 표시됩니다.</MapNotice>;
  }

  return <LoadedKakaoMap appKey={appKey} />;
};

const LoadedKakaoMap = ({ appKey }: { appKey: string }) => {
  const { lat, lon } = data.mapInfo;

  const [error] = useKakaoLoader({
    appkey: appKey,
    libraries: ['services', 'clusterer']
  });

  if (error) {
    return (
      <MapError role="status">
        카카오 지도 인증에 실패했습니다. JavaScript 키와 등록 도메인, 카카오맵 사용 설정을 확인해 주세요.
      </MapError>
    );
  }

  return (
    <Map 
      center={{ lat, lng: lon }} 
      style={{ width: '100%', height: '230px' }}
      level={3}
    >
      <MapMarker position={{ lat, lng: lon }} />
    </Map>
  );
};

const MapNotice = styled.div`
  display: grid;
  width: 100%;
  height: 160px;
  place-items: center;
  color: #746a68;
  background: #f5f0ee;
  font-size: 0.9rem;
`;

const MapError = styled.div`
  display: grid;
  width: 100%;
  min-height: 160px;
  box-sizing: border-box;
  place-items: center;
  padding: 24px;
  color: #746a68;
  background: #f5f0ee;
  font-size: 0.9rem;
  line-height: 1.6;
  text-align: center;
`;

export default KakaoMap;
