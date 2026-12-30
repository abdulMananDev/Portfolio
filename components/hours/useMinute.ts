import { useSyncExternalStore } from "react";

const often = (fn: () => void) => {
  const id = setInterval(fn, 5000);
  return () => clearInterval(id);
};
const thisMinute = () => Math.floor(Date.now() / 60000);

/** Minutes since 1970. Zero on the server, where the visitor's clock is unknown. */
export const useMinute = () => useSyncExternalStore(often, thisMinute, () => 0);
