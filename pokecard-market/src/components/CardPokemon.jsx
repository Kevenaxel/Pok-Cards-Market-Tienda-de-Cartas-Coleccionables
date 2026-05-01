function CardPokemon({ carta, onComprar }) {
  return (
    <article className={`card ${carta.comprado ? "comprada" : "bloqueada"}`}>
      {!carta.comprado && (
        <div className="candado-overlay">
          <span>🔒</span>
        </div>
      )}

      <div className="card-top">
        <span className="badge-coleccionable">Coleccionable</span>
        <span className="badge-tipo">{carta.tipo}</span>
      </div>

      <div className="card-imagen">
        <img src={carta.imagen} alt={carta.nombre} />
      </div>

      <div className="card-info">
        <span className="card-id">Carta #{carta.id}</span>
        <h3>{carta.nombre}</h3>

        <p>
          Carta digital única para desbloquear y guardar en tu colección
          personal.
        </p>

        <div className="card-footer">
          <strong>${carta.precio}</strong>

          <span className={carta.comprado ? "estado-ok" : "estado-lock"}>
            {carta.comprado ? "Desbloqueada" : "Bloqueada"}
          </span>
        </div>

        <button
          className="btn-principal"
          onClick={() => onComprar(carta)}
          disabled={carta.comprado}
        >
          {carta.comprado ? "Ya comprada" : "Comprar con PayPal"}
        </button>
      </div>
    </article>
  );
}

export default CardPokemon;