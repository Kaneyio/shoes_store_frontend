import styled from "styled-components";

export const WindowBody = styled.div`
  height: 100dvh;
  width: 100dvw;
  position: fixed;
  color: #ffffff30;
  background-color: #00000020;
  backdrop-filter: blur(4px);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  left: 0;
  top: 0;
`

export const WindowContainer = styled.div<{ $height?: string, $width?: string}>`
  height: 400px;
  width: 500px;
  background-color: white;
  box-shadow: var(--dft-box-shadow);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  color: black;

  ${props => `
    height: ${props.$height};
    width: ${props.$width};
  `}
`

export const WindowHeader = styled.div`
  height: 30px;
  width: 100%;
  box-shadow: var(--dft-box-shadow);
  position: relative;
  color: black;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
`

export const CloseButton = styled.div`
  color: black;
  position: absolute;
  right: 4px;
  bottom: 4px;
  height: 20px;
  width: 20px;
  cursor: pointer;

  svg {
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
`

export const WindowChildren = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 10px;
  box-sizing: border-box;
`