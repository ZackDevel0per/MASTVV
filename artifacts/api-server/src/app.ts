import express, { type Express } from "express";
import cors from "cors";
import router from "./routes/index.js";
import { conectarBot } from "./bot/whatsapp.js";
import { inicializarHojas } from "./bot/sheets.js";

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

async function iniciarBot() {
  try {
    console.log("📊 Inicializando hojas de Google Sheets...");
    await inicializarHojas();
    console.log("✅ Hojas de Google Sheets listas.");
  } catch (err) {
    console.error("⚠️ Error al inicializar Google Sheets:", err);
  }

  try {
    console.log("🤖 Iniciando bot de WhatsApp...");
    await conectarBot();
  } catch (err) {
    console.error("❌ Error al iniciar el bot:", err);
  }
}

iniciarBot();

export default app;
