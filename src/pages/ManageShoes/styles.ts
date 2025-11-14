import styled from "styled-components";
import { DftButton, DftInput } from "../../components/DftComponents/styles";

export const ManageShoesBody = styled.div`
  height: 100dvh;
  width: 100dvw;
  display: flex;
`

export const ManageCotainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const ManageHeader = styled.div`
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

export const MHeaderButton = styled(DftButton)`
  width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 100%;

  svg {
    height: 16px;
    width: 16px;
    flex-shrink: 0;
  }
`

export const MShoesContainer = styled.div`
  flex: 1;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  overflow: auto;
  align-content: flex-start;
  box-sizing: border-box;
  padding: 10px;
`

export const MShoeCard_ = styled.div`
  height: 100px;
  width: 200px;
  background-color: white;
  border-radius: 8px;
  box-shadow: var(--dft-box-shadow);
  cursor: pointer;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  user-select: none;
`

export const MShoeTitle = styled.span`
  text-align: center;
  font-size: 20px;
  font-weight: 600;
`

export const MShoeSubtitle = styled.span`
  text-align: center;
  font-size: 14px;
`

export const MShoeIcon = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;

  svg {
    height: 18px;
    width: 18px;
  }
`

export const ShoeEditorBody = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`

export const MInput = styled(DftInput)`
  text-align: center;
`

export const MButtonsBox = styled.div`
  margin: auto auto 0px auto;
  width: 100%;
  display: flex;
  gap: 10px;
`

export const MDeleteButton = styled(DftButton)`
  flex: 1;
  color: white;
  background-color: var(--p-red);

  &:hover {
    background-color: var(--p-red-hover);
  }
`

export const MSaveButton = styled(DftButton)`
  flex: 1;
`

export const DeleteConfirmBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 12px;

  span {
    margin-top: auto;
    text-align: center;
    white-space: pre-line;
  }
`