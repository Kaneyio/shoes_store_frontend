import { useState } from "react";
import logoWritten from "../../assets/logo-written.png";
import { callLogin } from "../../services/Login/loginService";
import { InputsContainer, LoginBody, LoginButton, LoginContainer, LogoInput, LogoWritten } from "./styles";
import { Icon } from "@iconify/react";

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loginLoad, setLoginLoad] = useState<boolean>(false);

  const hLogin = () => {
    setLoginLoad(true);
    callLogin({username, password})
      .finally(() => setLoginLoad(false));
  }

  return(
    <LoginBody>
      <LoginContainer>
        <LogoWritten src={logoWritten} />
        <InputsContainer>
          <LogoInput
            placeholder="Nome de usuário"
            value={username}
            onChange={(e) => setUsername(e.currentTarget.value)}
            onKeyDown={(e) => e.key === "Enter" && hLogin()}
          />
          <LogoInput
            placeholder="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)}
            onKeyDown={(e) => e.key === "Enter" && hLogin()}
          />
        </InputsContainer>
        <LoginButton
          onClick={() => hLogin()}
        >
          {loginLoad
            ? <Icon icon="line-md:loading-twotone-loop" />
            : 'Entrar'}
        </LoginButton>
      </LoginContainer>
    </LoginBody>
  )
}