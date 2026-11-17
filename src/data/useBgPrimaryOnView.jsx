import { useInView } from "framer-motion";
import { useContext, useEffect } from "react";
import { AppContext } from "./AppContext";

export function useBgPrimaryOnView(options) {
  const { setBgPrimaryTop } = useContext(AppContext);

  const { ref, inView } = useInView(
    options || {
      threshold: 0,
      rootMargin: "0% 0% -90% -90%",
    }
  );

  useEffect(() => {
    setBgPrimaryTop(inView);
  }, [inView, setBgPrimaryTop]);

  return { ref, inView };
}
