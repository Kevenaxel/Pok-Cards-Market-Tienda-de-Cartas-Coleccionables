import { useEffect, useState } from "react";
import CardPokemon from "./components/CardPokemon.jsx";
import ModalCompra from "./components/ModalCompra.jsx";

function App() {
  const [cartas, setCartas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [cartaSeleccionada, setCartaSeleccionada] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState("todos");
  const [compraExitosa, setCompraExitosa] = useState(null);

  useEffect(() => {
    cargarCartas();
  }, []);

  const cargarCartas = async () => {
    try {
      const comprasGuardadas =
        JSON.parse(localStorage.getItem("pokecards_compras")) || [];

      const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=25");
      const datos = await respuesta.json();

      const listado = await Promise.all(
        datos.results.map(async (pokemon, index) => {
          const resDetalle = await fetch(pokemon.url);
          const detalle = await resDetalle.json();

          return {
            id: detalle.id,
            nombre: detalle.name,
            imagen:
              detalle.sprites.other["official-artwork"].front_default ||
              detalle.sprites.front_default,
            tipo: detalle.types[0].type.name,
            precio: (3.99 + index * 0.75).toFixed(2),
            comprado: comprasGuardadas.includes(detalle.id),
          };
        })
      );

      setCartas(listado);
    } catch (error) {
      console.error(error);
      setMensaje("No se pudieron cargar las cartas desde la PokéAPI.");
    } finally {
      setCargando(false);
    }
  };

  const abrirCompra = (carta) => {
    setCartaSeleccionada(carta);
    setMensaje("");
    setCompraExitosa(null);
  };

  const cerrarCompra = () => {
    setCartaSeleccionada(null);
  };

  const registrarCompra = (idCarta) => {
    const comprasGuardadas =
      JSON.parse(localStorage.getItem("pokecards_compras")) || [];

    if (!comprasGuardadas.includes(idCarta)) {
      localStorage.setItem(
        "pokecards_compras",
        JSON.stringify([...comprasGuardadas, idCarta])
      );
    }

    const cartaComprada = cartas.find((carta) => carta.id === idCarta);

    setCartas((cartasActuales) =>
      cartasActuales.map((carta) =>
        carta.id === idCarta ? { ...carta, comprado: true } : carta
      )
    );

    setCartaSeleccionada(null);
    setMensaje("");
    setCompraExitosa(cartaComprada);
  };

  const cerrarGracias = () => {
    setCompraExitosa(null);
    document.getElementById("compras")?.scrollIntoView({ behavior: "smooth" });
  };

  const cartasCompradas = cartas.filter((carta) => carta.comprado);
  const tipos = ["todos", ...new Set(cartas.map((carta) => carta.tipo))];

  const cartasFiltradas =
    tipoFiltro === "todos"
      ? cartas
      : cartas.filter((carta) => carta.tipo === tipoFiltro);

  return (
    <main className="app">
      <header className="encabezado">
        <div className="encabezado-info">
          <span className="marca-pequena">PokéCards Market</span>
          <h1>Marketplace de cartas digitales</h1>
          <p>
            Catálogo conectado a PokéAPI con compra de prueba usando PayPal
            Sandbox.
          </p>
        </div>

        <a href="#compras" className="boton-compras">
          Mis compras ({cartasCompradas.length})
        </a>
      </header>

      <section className="panel-principal">
        <div className="panel-burbuja burbuja-uno"></div>
        <div className="panel-burbuja burbuja-dos"></div>
        <div className="panel-burbuja burbuja-tres"></div>

        <div className="panel-info">
          <span className="etiqueta">PokéAPI + PayPal Sandbox</span>

          <h2>Comprá cartas digitales únicas</h2>

          <p>
            Explorá personajes obtenidos desde PokéAPI, revisá su tipo y
            desbloqueá cartas coleccionables mediante pagos de prueba con
            PayPal Sandbox.
          </p>
        </div>

        <div className="panel-datos">
          <div>
            <small>Cartas cargadas</small>
            <strong>{cartas.length}</strong>
          </div>

          <div>
            <small>Compradas</small>
            <strong>{cartasCompradas.length}</strong>
          </div>

          <div>
            <small>Estado</small>
            <strong>Online</strong>
          </div>
        </div>
      </section>

      {mensaje && <div className="mensaje">{mensaje}</div>}

      <section className="barra-catalogo" id="catalogo">
        <div>
          <h2>Catálogo</h2>
          <p>Seleccioná una carta para abrir el pago con PayPal.</p>
        </div>

        <select value={tipoFiltro} onChange={(e) => setTipoFiltro(e.target.value)}>
          {tipos.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo === "todos" ? "Todos los tipos" : tipo}
            </option>
          ))}
        </select>
      </section>

      {cargando ? (
        <p className="loading">Cargando cartas desde PokéAPI...</p>
      ) : (
        <section className="grid-cartas">
          {cartasFiltradas.map((carta) => (
            <CardPokemon key={carta.id} carta={carta} onComprar={abrirCompra} />
          ))}
        </section>
      )}

      <section className="compras" id="compras">
        <h2>Mis cartas compradas</h2>

        {cartasCompradas.length === 0 ? (
          <p>No hay cartas compradas todavía.</p>
        ) : (
          <div className="lista-compras">
            {cartasCompradas.map((carta) => (
              <div className="compra-item" key={carta.id}>
                <img src={carta.imagen} alt={carta.nombre} />
                <div>
                  <strong>{carta.nombre}</strong>
                  <span>{carta.tipo}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {cartaSeleccionada && (
        <ModalCompra
          carta={cartaSeleccionada}
          onCerrar={cerrarCompra}
          onCompraExitosa={registrarCompra}
          onMensaje={setMensaje}
        />
      )}

      {compraExitosa && (
        <section className="modal-fondo">
          <div className="modal gracias">
            <h2>Compra realizada</h2>

            <img
              src={compraExitosa.imagen}
              alt={compraExitosa.nombre}
              className="modal-img"
            />

            <p>
              La carta <strong>{compraExitosa.nombre}</strong> fue desbloqueada
              correctamente.
            </p>

            <button className="btn-principal" onClick={cerrarGracias}>
              Ver mis compras
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

export default App;