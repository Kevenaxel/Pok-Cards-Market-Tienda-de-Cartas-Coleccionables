import React from "react";
import ReactDOM from "react-dom/client";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import App from "./App.jsx";
import "./index.css";
import "./App.css";

const initialOptions = {
  "client-id":
    "AU6Zuq5fr_4XxqxIYng9jRE_bJS1hSSJPgmIK6z74-T-sge4aHOf-VtYHZBeqXUkDfeFCrFvIHhScrqO",
  currency: "USD",
  intent: "authorize",
  components: "buttons",
  "disable-funding": "card,credit,paylater,venmo",
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <PayPalScriptProvider options={initialOptions}>
    <App />
  </PayPalScriptProvider>
);