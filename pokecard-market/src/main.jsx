import React from "react";
import ReactDOM from "react-dom/client";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import App from "./App.jsx";
import "./index.css";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <PayPalScriptProvider
      options={{
        clientId:
          "AU6Zuq5fr_4XxqxIYng9jRE_bJS1hSSJPgmIK6z74-T-sge4aHOf-VtYHZBeqXUkDfeFCrFvIHhScrqO",
        currency: "USD",
        intent: "capture",
        components: "buttons",
      }}
    >
      <App />
    </PayPalScriptProvider>
  </React.StrictMode>
);