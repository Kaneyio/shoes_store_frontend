import styled from "styled-components";
import { DftButton, DftInput } from "../../components/DftComponents/styles";

export const ShoeTypeBody = styled.div`
  height: 100dvh;
  width: 100dvw;
  display: flex;
`

export const ShoeTypeContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const ShoeTypeHeader = styled.div`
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

export const ShoeTypeButton = styled(DftButton)`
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

export const ShoeTypesContainer = styled.div`
  flex: 1;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  overflow: auto;
  align-content: flex-start;
  box-sizing: border-box;
  padding: 10px;
`

export const ShoeTypeCard_ = styled.div`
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

export const ShoeTypeTitle = styled.span`
  text-align: center;
  font-size: 20px;
  font-weight: 600;
`

export const ShoeTypeSubtitle = styled.span`
  text-align: center;
  font-size: 14px;
`

export const ShoeTypeIcon = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;

  svg {
    height: 18px;
    width: 18px;
  }
`

export const ShoeTypeEditorBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const ShoeTypeInput = styled(DftInput)`
  text-align: center;
`

export const ShoeTypeButtonsBox = styled.div`
  margin: 10px auto 0px auto;
  width: 100%;
  display: flex;
  gap: 10px;
`

export const ShoeTypeDeleteButton = styled(DftButton)`
  flex: 1;
  color: white;
  background-color: var(--p-red);

  &:hover {
    background-color: var(--p-red-hover);
  }
`

export const ShoeTypeConfirmButton = styled(DftButton)`
  flex: 1;
`

export const ShoeTypeSaveButton = styled(DftButton)`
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
    text-align: center;
    white-space: pre-line;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

export const AttributesContainer = styled.div`
  flex: 1;
  max-height: 338px;
  border: solid 1px var(--g-300);
  border-radius: 8px;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: auto;
  margin-top: auto;
`

export const NewAttributeButton = styled(ShoeTypeButton)`
  margin-left: auto;
  height: 26px;
`

export const AttributeBox = styled.div`
  height: 70px;
  width: 100%;
  background-color: white;
  border: solid 1px var(--g-200);
  flex-shrink: 0;
  border-radius: 4px;
  box-sizing: border-box;
  display: flex;
  padding: 10px;
  box-sizing: border-box;
  gap: 10px;
  align-items: center;
  justify-content: center;
`

export const InputTitledBox = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 12px;
  width: 100%;
  gap: 4px;
`

export const DeleteAttributeButton = styled(DftButton)`
  position: absolute;
  right: 10px;
  top: 10px;
  background-color: var(--p-red);
  color: white;
  position: static;
  width: 30px;
  display: grid;
  place-items: center;

  &:hover {
    background-color: var(--p-red-hover);
  }
`