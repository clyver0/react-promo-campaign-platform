import { useEffect, useState } from "react";

const DESKTOP = "(min-width: 1024px)";

export function useDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia(DESKTOP).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const onChange = () => setIsDesktop(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}
