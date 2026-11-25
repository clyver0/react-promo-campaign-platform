// Dados de exemplo SÓ para desenvolvimento (importado dinamicamente em import.meta.env.DEV quando GET /products falha).
// Volume parecido com o real: ~180 produtos, ~15% aceleradores ("I"), ~40% sem foto.
const marcas = ["Alpha Foods", "Bela Casa", "Cremosa", "Dona Flor", "Estrela do Sul", "Fresca", "Grão Nobre", "Higienix"];
const nomes = ["Café Torrado 500g", "Biscoito Recheado 130g", "Detergente Líquido 500ml", "Sabão em Pó 1kg", "Leite Integral 1L", "Molho de Tomate 340g", "Macarrão Espaguete 500g", "Amaciante 2L"];

export const produtosMock = Array.from({ length: 180 }, (_, i) => {
  const marca = marcas[i % marcas.length];
  return {
    id_produto: i + 1,
    categoria: "Exemplo",
    marca,
    produto: `${marca} ${nomes[(i * 3) % nomes.length]}`,
    ean: String(7890000000000 + i * 17).padStart(13, "0"),
    produto_participante: i % 7 === 0 ? "I" : "S",
    ...(i % 5 < 3 ? { img: "/images/produto-participante.png" } : {}),
  };
});
