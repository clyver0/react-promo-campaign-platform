// utils/filterProducts.js
export const filterProducts = ({ data, word, marca, chancesDobro, }) => {
  return data.filter((item) => {
    const search = word?.toLowerCase();

    const matchesWord =
      !search ||
      item.produto?.toLowerCase().includes(search) ||
      item.ean?.toLowerCase().includes(search) ||
      item.marca?.toLowerCase().includes(search);

    const matchesMarca =
      !marca || item.marca?.toLowerCase() === marca?.toLowerCase();

    const matchesChancesDobro =
      !chancesDobro ||
      String(item.produto_participante || "")
        .trim()
        .toUpperCase() === "I";

    return matchesWord && matchesMarca && matchesChancesDobro;;
  });
};
