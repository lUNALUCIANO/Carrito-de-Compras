
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Escribí un mensaje." });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 500,
        system: `Sos el asistente virtual de MoonDistribuidora, una tienda de productos de peluquería.
        Respondé en español, de manera amable y clara.
        Ayudá a los clientes con sus consultas.
        No inventes precios, stock ni disponibilidad.
        Si no tenés un dato, indicá que deben consultar con la tienda.`,
        messages: [
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Error al comunicarse con Claude."
      });
    }

    const answer = data.content?.find(item => item.type === "text")?.text;

    return res.status(200).json({ answer });

  } catch (error) {
    return res.status(500).json({
      error: "No se pudo conectar con Claude."
    });
  }
}
