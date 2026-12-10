export default function Historico({ itens, onSelecionar }) {
  if (itens.length === 0) return null;

  return (
    <section className="history-section" aria-labelledby="titulo-historico">
      <h3 id="titulo-historico">Buscas recentes:</h3>
      <div className="history-list">
        {itens.map((cep) => (
          <button
            className="history-item"
            key={cep}
            type="button"
            onClick={() => onSelecionar(cep)}
            aria-label={`Consultar novamente o CEP ${cep}`}
          >
            {cep}
          </button>
        ))}
      </div>
    </section>
  );
}
