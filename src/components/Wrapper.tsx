import styled from '@emotion/styled';

const Wrapper = styled.section`
  box-sizing: border-box;
  padding: 42px 34px;
  display: flex;
  align-items: center;
  flex-direction: column;
  color: #222;
  width: 100%;
  max-width: 100%;
  border-bottom: 1px solid #e8e3dc;

  @media (max-width: 480px) {
    padding: 34px 22px;
  }
`;

export default Wrapper;
