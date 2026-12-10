export default function ResultadoEtiqueta({
  enderecoFormatado,
  numero,
  complemento,
  copiaConcluida,
  onNumeroChange,
  onComplementoChange,
  onCopiar,
  onCompartilhar,
}) {
  return (
    <section className="result-section" aria-labelledby="titulo-resultado">
      <h2 className="visually-hidden" id="titulo-resultado">
        Etiqueta de endereço
      </h2>

      <div className="input-group address-fields">
        <label className="visually-hidden" htmlFor="numero">
          Número do endereço
        </label>
        <input
          id="numero"
          type="text"
          placeholder="Número"
          value={numero}
          onChange={(event) => onNumeroChange(event.target.value)}
        />

        <label className="visually-hidden" htmlFor="complemento">
          Complemento
        </label>
        <input
          id="complemento"
          type="text"
          placeholder="Complemento (Opcional)"
          value={complemento}
          onChange={(event) => onComplementoChange(event.target.value)}
        />
      </div>

      <pre className="address-preview">{enderecoFormatado}</pre>

      <div className="action-group">
        <button
          type="button"
          className={copiaConcluida ? 'success-button' : ''}
          onClick={onCopiar}
        >
          {copiaConcluida ? 'Copiado! ✓' : 'Copiar Etiqueta (Clipboard)'}
        </button>
        <button
          type="button"
          className="share-button"
          onClick={onCompartilhar}
        >
          Compartilhar (Web API)
        </button>
      </div>
    </section>
  );
}
