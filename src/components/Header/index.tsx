import { useNavigate } from "react-router-dom";
import { ButtonText, HeaderContainer, HedaerButton, LogoutButton } from "./styles";
import { Icon } from "@iconify/react";
import { callLogout } from "../../services/Logout/logoutService";

export default function Header() {
  const navigate = useNavigate();

  return (
    <HeaderContainer>
      <HedaerButton
        onClick={() => navigate('/shoes')}
      >
        <Icon icon="ph:sneaker-move-light" />
        <ButtonText>Calçados</ButtonText>
      </HedaerButton>
      <HedaerButton
        onClick={() => navigate('/shoes/manage')}
      >
        <Icon icon="ph:sneaker-move-light" />
        <Icon className="pop" icon="ph:gear-six-thin" />
        <ButtonText>Gerenciar calçados</ButtonText>
      </HedaerButton>
      <HedaerButton
        onClick={() => navigate('/shoes/types')}
      >
        <Icon icon="mdi-light:tag" style={{scale: 0.9}} />
        <Icon className="pop" icon="ph:gear-six-thin" />
        <ButtonText>G/ Tipos e atributos</ButtonText>
      </HedaerButton>
      <LogoutButton
        onClick={() => {
          callLogout();
          navigate('/login');
        }}
      >
        <Icon icon="hugeicons:logout-square-02" />
        <ButtonText>Sair</ButtonText>
      </LogoutButton>
    </HeaderContainer>
  )
}