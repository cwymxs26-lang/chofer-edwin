import { useState } from "react";

const URL_SCRIPT =
const URL_SCRIPT =
  "https://script.google.com/macros/s/AKfycbyZOFe7k7qI4GnHlE4GHxtMvKJe7gqbCU8Y4b48jzbZEIeVjiDBZltxLVCb-uABWomC/exec";
function App() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  async function enviarSolicitud() {
    if (!nombre || !telefono || !origen || !destino || !fecha || !hora) {
      alert("Completa todos los campos.");
      return;
    }

    try {
      const respuesta = await fetch(URL_SCRIPT, {
        method: "POST",
        mode: "cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          nombre,
          telefono,
          origen,
          destino,
          fecha,
          hora,
        }),
      });

      const texto = await respuesta.text();
      console.log(texto);

      alert("✅ Solicitud enviada correctamente.");

      setNombre("");
      setTelefono("");
      setOrigen("");
      setDestino("");
      setFecha("");
      setHora("");

      setMostrarFormulario(false);
    } catch (error) {
      console.error(error);
      alert("❌ Error al enviar la solicitud.");
    }
  }

  if (mostrarFormulario) {
    return (
      <div style={fondo}>
        <div style={tarjeta}>
          <h2 style={{ color: "#facc15", textAlign: "center" }}>
            🚖 Solicitar Viaje
          </h2>

          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={input}
          />

          <input
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            style={input}
          />

          <input
            placeholder="Lugar de recogida"
            value={origen}
            onChange={(e) => setOrigen(e.target.value)}
            style={input}
          />

          <input
            placeholder="Destino"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            style={input}
          />

          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            style={input}
          />

          <input
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            style={input}
          />

          <button style={botonAmarillo} onClick={enviarSolicitud}>
            Enviar Solicitud
          </button>

          <button
            style={botonGris}
            onClick={() => setMostrarFormulario(false)}
          >
            Regresar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={fondo}>
      <div style={tarjeta}>
        <h1 style={{ color: "#facc15", textAlign: "center" }}>
          🚖 Chofer Edwin
        </h1>

        <p style={{ textAlign: "center" }}>
          Servicio de Transporte Privado
        </p>

        <button
          style={botonAmarillo}
          onClick={() => setMostrarFormulario(true)}
        >
          Solicitar Viaje
        </button>

        <a
          href="https://wa.me/523319053634"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button style={botonVerde}>WhatsApp</button>
        </a>
      </div>
    </div>
  );
}

const fondo = {
  minHeight: "100vh",
  background: "#111827",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial",
};

const tarjeta = {
  width: "400px",
  background: "#1f2937",
  padding: "30px",
  borderRadius: "20px",
  color: "white",
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "8px",
  border: "1px solid #555",
  boxSizing: "border-box",
};

const botonAmarillo = {
  width: "100%",
  padding: "15px",
  marginTop: "20px",
  background: "#facc15",
  border: "none",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer",
};

const botonVerde = {
  width: "100%",
  padding: "15px",
  marginTop: "15px",
  background: "#25D366",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer",
};

const botonGris = {
  width: "100%",
  padding: "15px",
  marginTop: "10px",
  background: "#555",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "18px",
  cursor: "pointer",
};

export default App;