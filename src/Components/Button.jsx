import { HashLink } from "react-router-hash-link";
import { FaArrowCircleRight } from "react-icons/fa";

export const Button = ({
  id = "",
  link = "",
  className = "",
  children = "",
  disabled,
  onClick,
  onMouseLeave,
  onMouseOver,
  color = "primary",
  fill = "solid",
  target = "_self",
  type = "button",
  icon = false,
  childrenClass = "",
  ariaLabel,
  linkClass = "",
}) => {
  const isSolidOrOutline = fill === "solid" || fill === "outline";

  const variantClass = `button-${color}-${fill}`;
  const variantSpan = `button-span-${color}-${fill}`;
  const nome =
    typeof ariaLabel === "string" && ariaLabel ? ariaLabel : undefined;
  const classes = `button  ${variantClass} ${className} ${isSolidOrOutline ? "before:bg-stroke-before" : ""}`;

  const conteudo = (
    <>
      <span className={`w-full button-span ${variantSpan} ${childrenClass}`}>
        {children}
      </span>
      {icon ? (
        <FaArrowCircleRight className=" w-3 xl:w-4 scale-125" aria-hidden="true" />
      ) : null}
    </>
  );

  if (!link) {
    return (
      <button
        type={type}
        disabled={disabled}
        id={id}
        className={classes}
        onClick={onClick}
        onMouseLeave={onMouseLeave}
        onMouseOver={onMouseOver}
        aria-label={nome}
      >
        {conteudo}
      </button>
    );
  }

  const externo = link.startsWith("http://") || link.startsWith("https://");
  const aoClicar = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  const linkProps = {
    id,
    className: classes,
    onClick: aoClicar,
    onMouseLeave,
    onMouseOver,
    "aria-label": nome,
    "aria-disabled": disabled || undefined,
    tabIndex: disabled ? -1 : undefined,
  };

  const controle = externo ? (
    <a
      href={link}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      {...linkProps}
    >
      {conteudo}
    </a>
  ) : (
    <HashLink to={link} target={target} {...linkProps}>
      {conteudo}
    </HashLink>
  );

  return <span className={`button-link-wrapper ${linkClass}`}>{controle}</span>;
};
