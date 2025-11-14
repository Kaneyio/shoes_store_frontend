import type { ReactNode } from "react";
import { CloseButton, WindowBody, WindowChildren, WindowContainer, WindowHeader } from "./styles";
import { Icon } from "@iconify/react";

interface WindowProps {
  children?: ReactNode;
  onClose?: () => void;
  title: string;
  height?: string;
  width?: string;
}

export default function Window({ children, onClose, title, height, width }: WindowProps) {
  return(
    <WindowBody>
      <WindowContainer
        $height={height}
        $width={width}
      >
        <WindowHeader>
          <span>{title}</span>
          <CloseButton
            onClick={onClose}
          >
            <Icon icon="simple-line-icons:close" />
          </CloseButton>
        </WindowHeader>
        <WindowChildren>
          {children}
        </WindowChildren>
      </WindowContainer>
    </WindowBody>
  )
}