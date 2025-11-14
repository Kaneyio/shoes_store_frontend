import { Icon } from "@iconify/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AlertContext, setAlertRef } from "../../contexts/alertContext";
import { AlertContainer, AlertIcon, ErrorText } from "./styles";

export interface AlertProps {
  message: string;
  type: 'success' | 'warning' | 'error';
}

export default function AlertProvider({children}: {children: ReactNode}) {
  const [alert, setAlert] = useState<AlertProps>({} as AlertProps);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setAlertRef({ alert, setAlert });
  }, [alert]);

  useEffect(() => {
    if (!alert.message) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setAlert({} as AlertProps);
      timerRef.current = null;
    }, 5000);

  }, [alert.message]);

  return(
    <AlertContext.Provider value={{
      alert,
      setAlert
    }}>
      {children}
      {alert.message && <AlertContainer
        $type={alert.type}
      >
        <AlertIcon>
          {alert.type === 'success' && <Icon icon="qlementine-icons:success-32" />}
          {alert.type === 'warning' && <Icon icon="material-symbols-light:warning-outline-rounded" />}
          {alert.type === 'error' && <Icon icon="material-symbols-light:error-outline" />}
        </AlertIcon>
        <ErrorText>
          {alert.message}
        </ErrorText>
      </AlertContainer>}
    </AlertContext.Provider>
  )
}