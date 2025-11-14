import { createContext } from "react";
import type { AlertProps } from "../providers/Alert/alertProvider";

interface AlertContextProps {
  alert: AlertProps;
  setAlert: (alert: AlertProps) => void;
}

export const AlertContext = createContext<AlertContextProps>({} as AlertContextProps);

// variável global
export let alertRef: AlertContextProps;

// função pra setar de dentro do provider
export function setAlertRef(ctx: AlertContextProps) {
  alertRef = ctx;
}