function ModalGracias({ carta, onCerrar }) {
  return (
    <section className="modal-fondo">
      <div className="modal gracias">
        <h2>Compra realizada</h2>

        <img src={carta.imagen} alt={carta.nombre} className="modal-img" />

        <p>
          La carta <strong>{carta.nombre}</strong> fue desbloqueada
          correctamente.
        </p>

        <button className="btn-principal" onClick={onCerrar}>
          Ver mis compras
        </button>
      </div>
    </section>
  );
}

export default ModalGracias;