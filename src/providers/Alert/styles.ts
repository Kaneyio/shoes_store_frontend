import styled from "styled-components";
import type { AlertProps } from "./alertProvider";

export const AlertContainer = styled.div<{ $type: AlertProps['type']}>`
  height: 80px;
  width: 240px;
  background-color: var(--p-red);
  position: absolute;
  right: 10px;
  bottom: 10px;
  border-radius: 8px;
  box-shadow: var(--dft-box-shadow);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  font-size: 12px;
  color: white;
  gap: 10px;
  z-index: 100;

  ${props => props.$type === 'success' && `
    background-color: var(--p-green);
  `}

  ${props => props.$type === 'warning' && `
    background-color: var(--p-yellow);
  `}
`

export const AlertIcon = styled.div`
  height: 70%;
  aspect-ratio: 1/1;
  display: grid;
  place-items: center;
  margin: auto;

  svg {
    height: 90%;
    width: 90%;
  }
`

export const ErrorText = styled.span`
  width: 150px;
  white-space: break-spaces;
  word-wrap: break-word;
  overflow: auto;
  display: flex;
  align-items: center;
`