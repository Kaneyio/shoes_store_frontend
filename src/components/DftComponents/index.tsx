import { useState } from "react";
import { ArrowBox, DropDownBody, DropDownInput, DropList, ListItem } from "./styles";
import { Icon } from "@iconify/react";

export interface ListItemProps {
  id: number;
  name: string;
}

interface DropDownProps {
  title: string;
  listItem: ListItemProps[];
  onItemClick?: (item: ListItemProps) => void;
  item?: ListItemProps;
}

export function DropDown({ title, listItem, onItemClick, item }: DropDownProps) {
  const [listOpen, setListOpen] = useState<boolean>(false);
  const [itemSelected, setItemSelected] = useState<ListItemProps>({ 
    id: item?.id || -1,
    name: item?.name || ""
  });

  return(
    <DropDownBody>
      <ArrowBox
        $isOpen={listOpen}
      >
        <Icon icon="bx:up-arrow" />
      </ArrowBox>
      <DropDownInput
        $isOpen={listOpen}
        value={itemSelected.name}
        onChange={() => {}}
        placeholder={title}
        onFocus={() => {
          setItemSelected({ id: -1, name: "" });
          setListOpen(true);
        }}
        onBlur={() => {
          onItemClick?.(itemSelected);
          setTimeout(() => {
            setListOpen(false);
          }, 120);
        }}
      />
      {listOpen && <DropList>
        {listItem.map((item) => (
          <ListItem
            key={item.id}
            onClick={() => {
              setItemSelected(item);
              setListOpen(false);
              onItemClick?.(item);
            }}
          >
            {item.name}
          </ListItem>
        ))}
      </DropList>}
    </DropDownBody>
  )
}