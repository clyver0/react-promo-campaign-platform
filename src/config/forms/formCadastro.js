// Cadastro (Figma 2026): opções dos selects e valores iniciais do formulário.
// Os campos e o layout moram em Components/Cadastro/CadastroForm.jsx.

export const generos = [
  { text: "Masculino", value: "M" },
  { text: "Feminino", value: "F" },
  { text: "Outros", value: "O" },
];

export const dias = Array.from({ length: 31 }, (_, i) => {
  const d = String(i + 1).padStart(2, "0");
  return { text: d, value: d };
});

export const meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
].map((text, i) => ({ text, value: String(i + 1).padStart(2, "0") }));

// do ano atual até 100 anos atrás (menores de 18 recebem a mensagem da validação)
export const anos = Array.from({ length: 101 }, (_, i) => {
  const a = String(new Date().getFullYear() - i);
  return { text: a, value: a };
});

export const ufs = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
].map((uf) => ({ text: uf, value: uf }));

export const valoresIniciais = {
  documento: "",
  nome: "",
  diaNascimento: "",
  mesNascimento: "",
  anoNascimento: "",
  genero: "",
  cep: "",
  endereco: "",
  bairro: "",
  numero: "",
  complemento: "",
  uf: "",
  cidade: "",
  whatsapp: "",
  email: "",
  confirmarEmail: "",
  senha: "",
  confirmarSenha: "",
  regulamento: false,
  politica: false,
  mailing: false,
};

// Ordem de validação no envio (a primeira com erro recebe o foco)
export const ordemValidacao = [
  "nome",
  "nascimento",
  "genero",
  "cep",
  "endereco",
  "bairro",
  "numero",
  "uf",
  "cidade",
  "whatsapp",
  "email",
  "confirmarEmail",
  "senha",
  "confirmarSenha",
  "regulamento",
  "politica",
];
