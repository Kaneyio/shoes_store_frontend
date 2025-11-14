import styled from "styled-components";
import { DftButton } from "../../components/DftComponents/styles";

export const HomeBody = styled.div`
  height: 100dvh;
  width: 100dvw;
  display: flex;
`

export const ShoeContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const ShoesContainer = styled.div`
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-content: flex-start;
  overflow: auto;
`

export const ShoeCard_ = styled.div`
  height: 320px;
  min-width: 200px;
  width: calc(25% - 7.5px);
  background-color: white;
  border-radius: 8px;
  box-shadow: var(--dft-box-shadow);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`

export const ShoeDescription = styled.div`
  flex: 1;
  max-height: 110px;
  overflow: auto;
`

export const ImageBox = styled.div`
  height: 100px;
  width: 100%;
  border-radius: 4px;
  overflow: hidden;
`

export const ShoeImage = styled.img`
  max-height: 160px;
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  transition: all ease-in-out 0.1s;
  transform: translateY(-35%);

  &:hover {
    scale: 1.05;
  }
`

export const ShoeTitle = styled.span`
  width: 100%;
  font-weight: 600;
  text-align: center;
  font-size: 14px;
  padding: 4px 0px 14px 0px;
`

export const ShoeSubTitle = styled.div`
  font-size: 12px;
  box-sizing: border-box;
  flex-shrink: 0;

  & span:first-of-type {
    font-weight: 600;
  }
`

export const ShoeBuyButton = styled(DftButton)`
  margin-top: auto;
  width: 100%;
`

export const MarkIcon = styled.div`
  height: 10px;
  padding: 10px 0px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  svg {
    height: 20px;
    width: 20px;
  }
`

export const ShoeHeader = styled.div`
  height: 50px;
  width: 100%;
  background-color: white;
  box-shadow: var(--dft-box-shadow);
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
`