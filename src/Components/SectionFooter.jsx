export const SectionFooter = ({ color = "pri", className="" }) => {
  const bg =
    color === "pri"
      ? "bg-[url('/images/base/footer-section-pri.webp')]"
      : color === "sec" && "bg-[url('/images/base/footer-section-sec.webp')]";

  return (
    <div
      alt="Divisão de Seção"
      aria-hidden="true"
      className={`h-[10vh] w-screen bg-no-repeat ${bg} bg-[length:100%_100%] bg-bottom -mb-1  ${className}`}
    />
  );
};
