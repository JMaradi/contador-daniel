import { useState } from "react";
import Swal from "sweetalert2";

function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const decrementar = () => {
    if (contador === 0) {
      Swal.fire({
        icon: "warning",
        title: "No permitido",
        text: "El contador no puede ser menor que 0",
      });
      return;
    }
    setContador(contador - 1);
  };

  const reiniciar = () => {
    if (contador === 0) {
      Swal.fire({
        icon: "info",
        title: "Aviso",
        text: "El contador ya está en 0",
      });
      return;
    }

    Swal.fire({
      title: "¿Deseas reiniciar?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, reiniciar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        setContador(0);
        Swal.fire("Reiniciado", "El contador volvió a 0", "success");
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-96">
        <h1 className="text-2xl font-bold mb-6 text-gray-700">
          Contador de Eventos
        </h1>

        <p className="text-5xl font-extrabold text-blue-600 mb-8">
          {contador}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={incrementar}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Incrementar
          </button>

          <button
            onClick={decrementar}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Disminuir
          </button>

          <button
            onClick={reiniciar}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
