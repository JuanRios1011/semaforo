import { useState } from "react";
import Semaforo from "./semaforo.jsx";
import "./app.css";

function App() {
  const [colorSemaforo, setColorSemaforo] = useState('#FF0000');

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h2 style={{ color: colorSemaforo }}>Semáforo</h2>
      <Semaforo colorSemaforo={colorSemaforo} setColorSemaforo={setColorSemaforo} />
    </div>
  );
}

export default App;