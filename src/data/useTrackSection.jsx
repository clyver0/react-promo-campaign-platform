import { useInView } from "react-intersection-observer";
import { useContext, useEffect, useCallback } from "react";
import { AppContext, activeLinks } from "./AppContext";
import { useLocation } from "react-router-dom";

export const useTrackSection = () => {
  const { setBgPrimaryTop, setBgPrimaryBottom } = useContext(AppContext);
  const location = useLocation();

  const linkIsPrimary = activeLinks.includes(location.pathname);

  const top = useInView({
    threshold: 0,
    rootMargin: "-10% 0% -100% 0%",
  });

  const bottom = useInView({
    threshold: 0,
    rootMargin: "-100% 0% -10% 0%",
  });

  useEffect(() => {
    if (linkIsPrimary) return;
    setBgPrimaryTop(top.inView);
  }, [top.inView, linkIsPrimary, setBgPrimaryTop]);

  useEffect(() => {
    if (linkIsPrimary) return;
    setBgPrimaryBottom(bottom.inView);
  }, [bottom.inView, linkIsPrimary, setBgPrimaryBottom]);

  const ref = useCallback((el) => {
    if (!el) return;
    top.ref(el);
    bottom.ref(el);
  }, [top.ref, bottom.ref]);

  return {
    ref,
    inViewTop: top.inView,
    inViewBottom: bottom.inView,
  };
};