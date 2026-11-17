export const filterLojas = ({ data, word }) => {
  return data.filter((item) => {
    const search = word?.toLowerCase();

    const matchesWord =
      !search ||
      item.unidade?.toLowerCase().includes(search) ||
      item.local?.toLowerCase().includes(search) ||
      item.razaoSocial?.toLowerCase().includes(search);

    return matchesWord;
  });
};
