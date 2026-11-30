import { HashLink } from "react-router-hash-link";
import { FaArrowCircleRight, FaSpinner } from "react-icons/fa";

// Altere para `true` para forçar o estado de loading nos botões de submit durante testes de estilo
export const FORCE_FORM_LOADING = false;

export const Button = ({
  id = "",
  link = "",
  className = "",
  children = "",
  disabled,
  loading = false,
  loadingLabel = "Carregando...",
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
  const isLoading = loading || (type === "submit" && FORCE_FORM_LOADING);
  const isDisabled = disabled || isLoading;
  const showIcon = !isLoading && icon;

  const variantClass = `button-${color}-${fill}`;
  const variantSpan = `button-span-${color}-${fill}`;
  const nome =
    !isLoading && typeof ariaLabel === "string" && ariaLabel ? ariaLabel : undefined;
  const classes = `button  ${variantClass} ${className} ${isSolidOrOutline ? "before:bg-stroke-before" : ""}`;

  const conteudo = (
    <>
      <span className={`w-full button-span ${variantSpan} ${childrenClass}`}>
        {isLoading ? (
          <span className="flex items-center justify-center">
            <FaSpinner
              className="motion-safe:animate-spin h-4 w-4 mx-auto"
              aria-label={loadingLabel}
            />
          </span>
        ) : (
          children
        )}
      </span>
      {showIcon ? (
        <FaArrowCircleRight className=" w-3 xl:w-4 scale-125" aria-hidden="true" />
      ) : null}
    </>
  );

  if (!link) {
    return (
      <button
        type={type}
        disabled={isDisabled}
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
    if (isDisabled) {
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
    "aria-disabled": isDisabled || undefined,
    tabIndex: isDisabled ? -1 : undefined,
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
