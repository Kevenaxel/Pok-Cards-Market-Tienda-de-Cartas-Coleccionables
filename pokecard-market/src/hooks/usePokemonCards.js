import { useEffect, useState } from "react";

function usePokemonCards() {
  const [cartas, setCartas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState("todos");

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

    setCartas((actuales) =>
      actuales.map((carta) =>
        carta.id === idCarta ? { ...carta, comprado: true } : carta
      )
    );

    return cartaComprada;
  };

  const cartasCompradas = cartas.filter((carta) => carta.comprado);

  const tipos = ["todos", ...new Set(cartas.map((carta) => carta.tipo))];

  const cartasFiltradas =
    tipoFiltro === "todos"
      ? cartas
      : cartas.filter((carta) => carta.tipo === tipoFiltro);

  return {
    cartas,
    cargando,
    mensaje,
    setMensaje,
    tipoFiltro,
    setTipoFiltro,
    registrarCompra,
    cartasCompradas,
    tipos,
    cartasFiltradas,
  };
}

export default usePokemonCards;