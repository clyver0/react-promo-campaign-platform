import { marcas } from "../data/marcas";

export function BrandLogos({ className = "" }) {
  return (
    <ul className={`m-0 list-none p-0 ${className}`}>
      {marcas.map((marca) => (
        <li key={marca.alt} className="flex items-center justify-center">
          <img className="h-full w-full object-contain" src={marca.src} alt={marca.alt} />
        </li>
      ))}
    </ul>
  );
}
