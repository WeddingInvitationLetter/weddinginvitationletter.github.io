import styled from '@emotion/styled';

const RoundButton = styled.button`
  padding: 0.5em 1em;
  border-radius: 20px;
  outline: none;
  box-shadow: none;
  font-size: 0.9rem;
  cursor: pointer;
  color: #66564e;
  text-decoration: none;
  background-color: #f4f1ec;
  border: 1px solid #e8e3dc;
`.withComponent('a');

export default RoundButton;
