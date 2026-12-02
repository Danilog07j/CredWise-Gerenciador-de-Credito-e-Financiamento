import { useEffect, useRef, useState } from "react";

// Caixa de confirmação para ações importantes (usa o <dialog> nativo: Esc fecha e o foco fica preso nela)
export default function ModalConfirmacao({
  titulo,
  texto,
  rotuloConfirmar = "Confirmar",
  perigo = false,
  pedirMotivo = false,
  aoConfirmar,
  aoCancelar,
}) {
  const ref = useRef(null);
  const [motivo, setMotivo] = useState("");

  useEffect(() => {
    const caixa = ref.current;
    if (caixa && !caixa.open) caixa.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-titulo"
      onCancel={(e) => {
        e.preventDefault();
        aoCancelar();
      }}
      onClick={(e) => {
        if (e.target === ref.current) aoCancelar();
      }}
    >
      <div className="modal__corpo">
        <h2 id="modal-titulo">{titulo}</h2>
        <p>{texto}</p>
        {pedirMotivo && (
          <div className="campo">
            <label htmlFor="motivo">Motivo (opcional)</label>
            <input
              id="motivo"
              type="text"
              placeholder="Ex.: renda insuficiente para o valor solicitado"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
            />
          </div>
        )}
        <div className="acoes acoes--fim">
          <button type="button" className="botao botao--contorno" onClick={aoCancelar}>Cancelar</button>
          <button
            type="button"
            className={perigo ? "botao botao--perigo-cheio" : "botao"}
            onClick={() => aoConfirmar(motivo)}
          >
            {rotuloConfirmar}
          </button>
        </div>
      </div>
    </dialog>
  );
}
