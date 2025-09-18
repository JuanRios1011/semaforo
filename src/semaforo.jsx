import { useState } from "react";

export default function Semaforo({ colorSemaforo, setColorSemaforo }) {
  return (
    <div className="btn-group-vertical">
      <button
        className="btn btn-danger"
        onClick={() => setColorSemaforo("#FF0000")}
        disabled={colorSemaforo === "#FF0000"}
      >
        Rojo
      </button>

      <button
        className="btn btn-warning"
        onClick={() => setColorSemaforo("#ffff00")}
        disabled={colorSemaforo === "#ffff00"}
      >
        Amarillo
      </button>

      <button
        className="btn btn-success"
        onClick={() => setColorSemaforo("#00FF00")}
        disabled={colorSemaforo === "#00FF00"}
      >
        Verde
      </button>
    </div>
  );
}

