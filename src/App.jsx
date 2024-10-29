import React from "react";
import Home from "./pages/home/Home";
import Toast from "./components/toast-message/Toast";


function App() {
  return (
    <>
      <Toast bottomRight="bottom-right" />
      <Home />
    </>
  );
}

export default App;
