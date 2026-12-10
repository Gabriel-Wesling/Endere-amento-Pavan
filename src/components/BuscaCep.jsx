export default function BuscaCep({
  cep,
  carregando,
  erro,
  onCepChange,
  onBuscar,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onBuscar();
  }

  return (
    <div className="search-section" aria-labelledby="titulo-busca">
      <h2 id="titulo-busca">Buscar Endereço</h2>

      <form className="input-group" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="cep">
          CEP
        </label>
        <input
          id="cep"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="Digite o CEP (Ex: 01001-000)"
          maxLength={9}
          value={cep}
          onChange={(event) => onCepChange(event.target.value)}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'mensagem-erro' : undefined}
        />
        <button type="submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {carregando && (
        <p className="loading-message" role="status">
          Buscando endereço...
        </p>
      )}

      {erro && (
        <p className="error-message" id="mensagem-erro" role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}
