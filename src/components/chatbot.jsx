
import { useState } from "react";

function ChatBot() {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([
    {
      tipo: "bot",
      texto: "¡Hola! 👋 Soy el asistente virtual de MoonDistribuidora. ¿En qué puedo ayudarte?"
    }
  ]);
  const [cargando, setCargando] = useState(false);

  const enviarMensaje = async (e) => {
    e.preventDefault();

    if (!mensaje.trim() || cargando) return;

    const texto = mensaje.trim();

    setMensajes((previos) => [
      ...previos,
      { tipo: "usuario", texto }
    ]);

    setMensaje("");
    setCargando(true);

    try {
      const respuesta = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: texto })
      });

      const data = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(data.error || "No se pudo obtener una respuesta.");
      }

      setMensajes((previos) => [
        ...previos,
        {
          tipo: "bot",
          texto: data.answer || "No recibí una respuesta."
        }
      ]);
    } catch (error) {
      setMensajes((previos) => [
        ...previos,
        {
          tipo: "bot",
          texto: "Disculpá, hubo un problema al responder. Intentá nuevamente."
        }
      ]);
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setAbierto(!abierto)}
        style={estilos.boton}
        aria-label="Abrir asistente virtual"
      >
        {abierto ? "✕" : "💬"}
      </button>

      {abierto && (
        <div style={estilos.ventana}>
          <div style={estilos.encabezado}>
            <strong>MoonDistribuidora</strong>
            <div style={{ fontSize: "12px" }}>
              Asistente virtual
            </div>
          </div>

          <div style={estilos.conversacion}>
            {mensajes.map((item, index) => (
              <div
                key={index}
                style={{
                  ...estilos.mensaje,
                  alignSelf:
                    item.tipo === "usuario" ? "flex-end" : "flex-start",
                  background:
                    item.tipo === "usuario" ? "#dceeff" : "#f1f1f1"
                }}
              >
                {item.texto}
              </div>
            ))}

            {cargando && (
              <div style={estilos.escribiendo}>
                Claude está escribiendo...
              </div>
            )}
          </div>

          <form onSubmit={enviarMensaje} style={estilos.formulario}>
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribí tu consulta..."
              style={estilos.input}
              disabled={cargando}
            />

            <button
              type="submit"
              disabled={cargando || !mensaje.trim()}
              style={estilos.enviar}
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </>
  );
}

const estilos = {
  boton: {
    position: "fixed",
    bottom: "22px",
    right: "22px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    border: "none",
    background: "#202020",
    color: "white",
    fontSize: "26px",
    cursor: "pointer",
    zIndex: 9999,
    boxShadow: "0 3px 12px rgba(0,0,0,0.3)"
  },
  ventana: {
    position: "fixed",
    bottom: "95px",
    right: "22px",
    width: "min(350px, calc(100vw - 32px))",
    height: "450px",
    background: "white",
    borderRadius: "14px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 9999
  },
  encabezado: {
    background: "#202020",
    color: "white",
    padding: "15px"
  },
  conversacion: {
    flex: 1,
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto"
  },
  mensaje: {
    padding: "10px 12px",
    borderRadius: "12px",
    maxWidth: "85%",
    fontSize: "14px",
    overflowWrap: "anywhere"
  },
  escribiendo: {
    fontSize: "12px",
    color: "#777"
  },
  formulario: {
    display: "flex",
    gap: "6px",
    padding: "10px",
    borderTop: "1px solid #ddd"
  },
  input: {
    flex: 1,
    minWidth: 0,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  },
  enviar: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#202020",
    color: "white",
    cursor: "pointer"
  }
};

export default ChatBot;
