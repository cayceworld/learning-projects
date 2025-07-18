import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Providers from "./Prividers";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

function Root() {


  return (
    <React.StrictMode>
      <Providers>
        <App/>
      </Providers>
    </React.StrictMode>
  )
}


root.render(<Root/>);
