// utils/filterProducts.js
// Recebe os produtos já adaptados (src/services/produtos.js): `busca` é a chave sem acento/caixa e `acelerador` é boolean.
import { semAcento, chaveMarca } from "../../services/produtos";

export const filterProducts = ({ data, word, marca, chancesDobro }) => {
  const search = semAcento(word);
  const marcaChave = chaveMarca(marca);

  return data.filter((item) => {
    const matchesWord = !search || item.busca.includes(search);
    const matchesMarca = !marcaChave || chaveMarca(item.marca) === marcaChave;
    const matchesChancesDobro = !chancesDobro || item.acelerador;

    return matchesWord && matchesMarca && matchesChancesDobro;
  });
};
