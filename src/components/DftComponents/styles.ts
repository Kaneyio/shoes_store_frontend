import styled from "styled-components";

export const DftInput = styled.input`
  border-radius: 100px;
  border: solid 1px var(--g-300);
  outline: none;
  height: 26px;
  font-size: 12px;
  box-sizing: border-box;
  flex-shrink: 0;
`

export const DftButton = styled.button`
  width: 80px;
  height: 26px;
  border-radius: 8px;
  box-sizing: border-box;
  border: none;
  background-color: var(--g-200);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;

  &:hover {
    transition: all ease-in-out 0.2s;
    background-color: var(--g-300);
  }
`

export const DropDownInput = styled(DftInput)<{ $isOpen: boolean}>`
  width: 100%;
  text-align: center;

  ${props => props.$isOpen && `
    border-radius: 13px 13px 0px 0px;
  `}
`

export const DropDownBody = styled.div`
  position: relative;
`

export const ArrowBox = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  right: 6px;
  top: 4px;

  svg {
    transform: ${props => props.$isOpen ? 'rotate(0deg)' : 'rotate(180deg)'};
    transition: all ease-in-out 0.2s;
    color: black;
    right: 6px;
    height: 12px;
    width: 12px;
  }
`

export const DropList = styled.div`
  color: white;
  height: 100px;
  box-shadow: var(--dft-box-shadow);
  border: solid 1px var(--g-300);
  border-top: none;
  border-radius: 0px 0px 13px 13px;
  color: black;
  padding: 4px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: absolute;
  width: 100%;
  background-color: white;
  overflow: auto;
`

export const ListItem = styled.div`
  font-size: 12px;
  border-radius: 4px;
  transition: all ease-in-out 0.2s;
  padding: 0px 2px;
  box-sizing: border-box;
  cursor: pointer;

  &:hover {
    background-color: var(--g-300);
  }
`