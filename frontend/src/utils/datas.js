export const formatarData = (iso) => {
  const data = new Date(iso);
  return Number.isNaN(data.getTime()) ? "-" : data.toLocaleDateString("pt-BR");
};
