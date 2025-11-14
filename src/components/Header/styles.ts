import styled from "styled-components";

export const HeaderContainer = styled.div`
  height: 100%;
  width: 60px;
  background-color: white;
  box-shadow: var(--dft-box-shadow);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 1;
`

export const HedaerButton = styled.button`
  width: 40px;
  height: 40px;
  background-color: var(--g-200);
  display: flex;
  align-items: center;
  justify-content: start;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all ease 0.2s;
  font-size: 0px;
  position: relative;
  white-space: nowrap;
  z-index: 1;

  .pop {
    position: absolute;
    height: 14px;
    width: 14px;
    top: 2px;
    right: 2px;
  }

  span {
    width: 0px;
  }

  svg {
    height: 28px;
    width: 28px;
    pointer-events: none;
    flex-shrink: 0;
  }

  &:hover {
    color: white;
    background-color: var(--g-400);
    width: 180px;
    font-size: 12px;
    text-align: center;
    box-shadow: var(--dft-box-shadow);

    span {
      width: 100%;
    }
  }
`

export const ButtonText = styled.span`
  width: 100%;
`

export const LogoutButton = styled(HedaerButton)`
  margin-top: auto;

  svg {
    scale: 0.9;
    rotate: 180deg;
  }
`