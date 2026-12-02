import Icone from "./Icone.jsx";

const ICONES = { sucesso: "sucesso", erro: "alerta", info: "info" };

// tipo: "sucesso" | "erro" | "info". Erros importantes viram um card próprio, com título.
export default function Aviso({ tipo = "info", titulo, children }) {
  return (
    <div className={`aviso aviso--${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      <span className="aviso__icone"><Icone nome={ICONES[tipo]} tamanho={22} /></span>
      <div className="aviso__texto">
        {titulo && <strong className="aviso__titulo">{titulo}</strong>}
        <p>{children}</p>
      </div>
    </div>
  );
}
