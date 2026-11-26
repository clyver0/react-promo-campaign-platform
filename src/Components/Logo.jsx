import { useContext } from "react";
import { AppContext } from "../data/AppContext";
import { useSiteInfo } from "../data/siteInfo";

export const Logo = ({
  className = "",
  isMobile = false,
  primary,
  alt,
}) => {
  const { campaignName } = useSiteInfo();
  const { bgPrimaryTop } = useContext(AppContext);
  const isPrimary = primary ?? bgPrimaryTop;

  const src = isMobile
    ? isPrimary
      ? "/images/base/logos/pri.webp"
      : "/images/base/logos/sec.webp"
    : isPrimary
      ? "/images/base/logos/pri-md.webp"
      : "/images/base/logos/sec-md.webp";

  return (
    <img
      className={`header-top-logo ${className}`.trim()}
      src={src}
      alt={alt || campaignName}
    />
  );
};
