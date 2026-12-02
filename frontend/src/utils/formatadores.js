const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatarMoeda = (valor) => moeda.format(Number.isFinite(valor) ? valor : 0);

export const formatarPercentual = (valor, casas = 2) =>
  `${Number(valor).toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })}%`;

export const somenteDigitos = (texto = "") => String(texto).replace(/\D/g, "");

// 12345678910 -> 123.456.789-10 (funciona enquanto o usuário digita)
export const formatarCpf = (cpf = "") =>
  somenteDigitos(cpf)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
