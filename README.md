# PokéCards Market

Aplicación web interactiva desarrollada para el Examen Parcial #2 de Desarrollo Web.

El proyecto permite explorar, visualizar y comprar cartas digitales coleccionables inspiradas en personajes obtenidos desde la PokéAPI. Cada carta funciona como un producto digital que puede desbloquearse mediante una compra de prueba utilizando PayPal Sandbox.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- HTML
- CSS
- PokéAPI
- PayPal Sandbox
- LocalStorage

## Funcionalidades principales

- Consumo de datos desde la PokéAPI.
- Visualización de 25 cartas coleccionables.
- Cada carta muestra:
  - Imagen
  - Nombre
  - Tipo
  - Precio
- Filtro por tipo de carta.
- Selección de carta para compra.
- Integración con PayPal Sandbox.
- Validación de pago aprobado.
- Desbloqueo visual de carta comprada.
- Mensaje de compra exitosa.
- Mensaje si el pago es cancelado o falla.
- Sección de cartas compradas.
- Persistencia de compras con LocalStorage.

## Estructura del proyecto



## Credenciales Para Pagos
sb-hlzyd50802534@personal.example.com

Contrasenia
ae'&2Ax*


Visualizar Pokedex
https://pok-cards-market-tienda-de-cartas-c.vercel.app/

```txt
pokecard-market/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CardPokemon.jsx
│   │   ├── ModalCompra.jsx
│   │   └── ModalGracias.jsx
│   ├── hooks/
│   │   └── usePokemonCards.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js



