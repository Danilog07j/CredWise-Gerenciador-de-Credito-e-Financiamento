import { STATUS } from "../../config/status.js";

export default function Selo({ status }) {
  const dados = STATUS[status] ?? STATUS.SIMULADA;
  return <span className={`selo ${dados.classe}`}>{dados.rotulo}</span>;
}
