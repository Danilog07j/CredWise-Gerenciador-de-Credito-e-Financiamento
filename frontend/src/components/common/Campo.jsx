// Rótulo + campo + mensagem de ajuda ou erro (o erro aparece logo abaixo do campo)
export default function Campo({ id, rotulo, erro, ajuda, obrigatorio = false, children }) {
  return (
    <div className={erro ? "campo campo--erro" : "campo"}>
      <label htmlFor={id}>
        {rotulo}
        {obrigatorio && (
          <>
            <span className="obrigatorio" aria-hidden="true"> *</span>
            <span className="sr-only"> (obrigatório)</span>
          </>
        )}
      </label>
      {children}
      {erro ? (
        <small className="campo__erro" role="alert">{erro}</small>
      ) : (
        ajuda && <small className="campo__ajuda">{ajuda}</small>
      )}
    </div>
  );
}
