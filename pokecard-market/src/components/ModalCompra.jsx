import {
  PayPalButtons,
  FUNDING,
  usePayPalScriptReducer,
} from "@paypal/react-paypal-js";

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
          Para desbloquear esta carta, iniciá sesión y aprobá el pago con
          PayPal Sandbox.
        </p>

        <div className="paypal-box">
          {isPending && <p className="paypal-info">Cargando PayPal...</p>}

          {isRejected && (
            <p className="paypal-error">
              PayPal no cargó. Revisá el Client ID Sandbox.
            </p>
          )}

          {!isPending && !isRejected && (
            <PayPalButtons
              fundingSource={FUNDING.PAYPAL}
              style={{
                layout: "vertical",
                color: "gold",
                shape: "rect",
                label: "paypal",
              }}
              forceReRender={[carta.id, carta.precio]}
              createOrder={(data, actions) => {
                return actions.order.create({
                  intent: "AUTHORIZE",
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
              onApprove={async (data) => {
                console.log("PAGO APROBADO PAYPAL:", data);

                if (data.orderID && data.payerID) {
                  onCompraExitosa(carta.id);
                } else {
                  onMensaje("El pago no fue aprobado correctamente.");
                  onCerrar();
                }
              }}
              onCancel={() => {
                onMensaje("Pago cancelado. La carta sigue bloqueada.");
                onCerrar();
              }}
              onError={(error) => {
                console.error("ERROR PAYPAL:", error);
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