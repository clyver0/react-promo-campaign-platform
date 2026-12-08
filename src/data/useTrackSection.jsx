import { useInView } from "react-intersection-observer";
import { useContext, useEffect, useCallback, useRef } from "react";
import { AppContext, activeLinks } from "./AppContext";
import { useLocation } from "react-router-dom";

export const useTrackSection = () => {
  const { setBgPrimaryTop, setBgPrimaryBottom } = useContext(AppContext);
  const location = useLocation();
  const prevTopInView = useRef(false);
  const prevBottomInView = useRef(false);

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
    if (top.inView || prevTopInView.current) {
      setBgPrimaryTop(top.inView);
    }
    prevTopInView.current = top.inView;
  }, [top.inView, linkIsPrimary, setBgPrimaryTop]);

  useEffect(() => {
    if (linkIsPrimary) return;
    if (bottom.inView || prevBottomInView.current) {
      setBgPrimaryBottom(bottom.inView);
    }
    prevBottomInView.current = bottom.inView;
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