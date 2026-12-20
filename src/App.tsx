import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { Heading1 } from '@/components/Text.tsx';
import Wrapper from '@/components/Wrapper.tsx';
import Account from '@/layout/Account/Account.tsx';
import Container from '@/layout/Container.tsx';
import CoupleIntro from '@/layout/CoupleIntro/CoupleIntro.tsx';
import Countdown from '@/layout/Countdown/Countdown.tsx';
import FamilyQA from '@/layout/FamilyQA/FamilyQA.tsx';
import FloatingBar from '@/layout/FloatingBar/FloatingBar.tsx';
import GalleryWrap from '@/layout/Gallery/GalleryWrap.tsx';
import Guestbook from '@/layout/Guestbook/Guestbook.tsx';
import Invitation from '@/layout/Invitation/Invitation.tsx';
import Location from '@/layout/Location/Location.tsx';
import Main from '@/layout/Main/Main.tsx';
import IntroScreen from '@/layout/Intro/IntroScreen.tsx';
import data from 'data.json';
import { IData } from '@/types/data.ts';

function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const galleryRef = useRef(null);

  useEffect(() => {
    window.addEventListener('scroll', checkScrollPosition);
    return () => {
      window.removeEventListener('scroll', checkScrollPosition);
    };
  }, []);

  useEffect(() => {
    if (!isTransitioning) return;

    const revealFrame = window.requestAnimationFrame(() => setHasEntered(true));
    const timeoutId = window.setTimeout(() => setIsIntroVisible(false), 1250);
    return () => {
      window.cancelAnimationFrame(revealFrame);
      window.clearTimeout(timeoutId);
    };
  }, [isTransitioning]);

  const enterInvitation = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
    }
  };

  const checkScrollPosition = () => {
    if (galleryRef.current) {
      const { offsetTop } = galleryRef.current;
      const scrollPosition = window.scrollY;

      if (scrollPosition >= offsetTop) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    }
  };

  return (
    <>
      {(isTransitioning || hasEntered) && (
        <InvitationPage $isRevealed={hasEntered}>
          <Container>
            <Main />
            <Wrapper>
              <Heading1>모시는 글</Heading1>
              <Invitation />
            </Wrapper>
            <CoupleIntro />
            <FamilyQA />
            <Wrapper ref={galleryRef}>
              <Heading1>Gallery</Heading1>
              <GalleryWrap />
            </Wrapper>
            {(data as IData).hostInfo.some((host) => host.accountInfo.length > 0) && (
              <Wrapper>
                <Heading1>마음 전하실 곳</Heading1>
                <Account />
              </Wrapper>
            )}
            <Wrapper>
              <Heading1>오시는 길</Heading1>
              <Location />
            </Wrapper>
            <Countdown />
            <Wrapper>
              <Heading1>신랑 신부에게</Heading1>
              <Guestbook />
            </Wrapper>
            <FloatingBar isVisible={isVisible} />
          </Container>
        </InvitationPage>
      )}
      {isIntroVisible && (
        <IntroScreen
          isExiting={isTransitioning}
          onEnter={enterInvitation}
        />
      )}
    </>
  );
}

const InvitationPage = styled.div<{ $isRevealed: boolean }>`
  opacity: ${(props) => (props.$isRevealed ? 1 : 0)};
  transform: ${(props) => (props.$isRevealed ? 'none' : 'translateY(18px)')};
  transition: opacity 1100ms ease, transform 1100ms cubic-bezier(0.2, 0.7, 0.2, 1);
`;

export default App;
