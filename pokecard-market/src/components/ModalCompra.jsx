import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";

function ModalCompra({ carta, onCerrar, onCompraExitosa, onMensaje }) {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();

  return (
    <section className="modal-fondo">
      <div className="modal">
        <button className="cerrar" onClick={onCerrar}>
          ×
        </button>

        <img src={carta.imagen} alt={carta.nombre} className="modal-img" />

        <h2>{carta.nombre}</h2>
        <p className="modal-tipo">Tipo: {carta.tipo}</p>
        <h3>${carta.precio}</h3>

        <p className="texto-modal">
          Para desbloquear esta carta, completá el pago de prueba con PayPal
          Sandbox.
        </p>

        <div className="paypal-box">
          {isPending && <p className="paypal-info">Cargando PayPal...</p>}

          {isRejected && (
            <p className="paypal-error">
              PayPal no cargó. Revisá el Client ID o probá abrir en incógnito.
            </p>
          )}

          {!isPending && !isRejected && (
            <PayPalButtons
              style={{
                layout: "vertical",
                color: "gold",
                shape: "rect",
                label: "paypal",
              }}
              forceReRender={[carta.id, carta.precio]}
              createOrder={(data, actions) => {
                return actions.order.create({
                  purchase_units: [
                    {
                      description: `Compra de carta ${carta.nombre}`,
                      amount: {
                        currency_code: "USD",
                        value: carta.precio,
                      },
                    },
                  ],
                });
              }}
              onApprove={async (data, actions) => {
                try {
                  await actions.order.capture();
                  onCompraExitosa(carta.id);
                } catch (error) {
                  console.error(error);
                  onMensaje("Error al capturar el pago.");
                }
              }}
              onCancel={() => {
                onMensaje("Pago cancelado. La carta sigue bloqueada.");
                onCerrar();
              }}
              onError={(error) => {
                console.error(error);
                onMensaje("Ocurrió un error con PayPal.");
                onCerrar();
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default ModalCompra;