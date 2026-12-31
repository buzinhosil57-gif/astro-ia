
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Status da Astro IA
app.get("/api/status", (req, res) => {
  res.json({
    nome: "Astro IA",
    status: "online"
  });
});

// Receber mensagens do chat
app.post("/api/chat", async (req, res) => {
  try {
    const { mensagem } = req.body;

    if (!mensagem || typeof mensagem !== "string" || !mensagem.trim()) {
      return res.status(400).json({
        erro: "Envie uma mensagem válida."
      });
    }

    res.json({
      resposta: "A Astro IA recebeu sua mensagem. O modelo de inteligência artificial ainda será conectado."
    });

  } catch (erro) {
    console.error("Erro no chat:", erro);

    res.status(500).json({
      erro: "Não foi possível processar sua mensagem."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Astro IA iniciada na porta ${PORT}`);
});

