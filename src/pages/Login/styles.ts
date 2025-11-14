import styled from "styled-components";
import { DftButton, DftInput } from "../../components/DftComponents/styles";

export const LoginBody = styled.div`
  height: 100dvh;
  width: 100dvw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const LoginContainer = styled.div`
  height: 260px;
  width: 240px;
  background-color: white;
  border-radius: 8px;
  box-shadow: var(--dft-box-shadow);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
`

export const InputsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const LogoWritten = styled.img`
  width: 100%;
  scale: 0.8;
`

export const LogoInput = styled(DftInput)`
  text-align: center;
  width: 100%;
`

export const LoginButton = styled(DftButton)`
  width: 100%;
  
  svg {
    height: 18px;
    width: 18px;
  }
`