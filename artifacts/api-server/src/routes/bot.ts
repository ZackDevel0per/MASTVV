import { Router, type IRouter, type Request, type Response } from "express";
import {
  procesarPago,
  getBotEstado,
  solicitarCodigoPareo,
  setBotActivo,
  enviarImagenPersonalizada,
  enviarVideoPersonalizado,
  enviarMensaje,
} from "../bot/whatsapp.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUTH_FOLDER = path.join(__dirname, "../../auth_info_baileys");

const router: IRouter = Router();

const TOKEN_SECRETO = process.env.TASKER_TOKEN || "cambia_este_token_seguro_2024";

function verificarToken(req: Request, res: Response): boolean {
  const token = req.body?.token || req.query?.token || req.headers["x-bot-token"];
  if (token !== TOKEN_SECRETO) {
    res.status(401).json({ ok: false, mensaje: "Token de autenticación inválido" });
    return false;
  }
  return true;
}

// ═════════════════════════════════════════════════════════
// ESTADO DEL BOT
// ═════════════════════════════════════════════════════════
router.get("/bot/estado", (_req, res) => {
  const estado = getBotEstado();
  res.json({
    ok: true,
    ...estado,
    timestamp: new Date().toISOString(),
  });
});

// ═════════════════════════════════════════════════════════
// ACTIVAR / DESACTIVAR BOT
// ═════════════════════════════════════════════════════════
router.post("/bot/activar", (req, res) => {
  const { activo } = req.body;
  if (typeof activo !== "boolean") {
    res.status(400).json({
      ok: false,
      mensaje: "Se requiere: { activo: true } o { activo: false }",
    });
    return;
  }
  setBotActivo(activo);
  res.json({
    ok: true,
    mensaje: activo
      ? "✅ Bot ACTIVADO. Responde a todos los mensajes."
      : "⏸️ Bot DESACTIVADO. No responde mensajes.",
    botActivo: activo,
  });
});

// ═════════════════════════════════════════════════════════
// CÓDIGO DE PAREO (para conectar bot a WhatsApp)
// ═════════════════════════════════════════════════════════
router.post("/bot/codigo-pareo", async (req, res) => {
  const { telefono } = req.body;

  if (!telefono) {
    res.status(400).json({
      ok: false,
      mensaje: "Se requiere el campo 'telefono'. Ejemplo: 5215512345678",
    });
    return;
  }

  try {
    const codigo = await solicitarCodigoPareo(telefono);
    res.json({
      ok: true,
      codigo,
      instrucciones: `En tu WhatsApp ve a: Dispositivos vinculados → Vincular con número de teléfono → ingresa: ${codigo}`,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      mensaje: err instanceof Error ? err.message : "Error al solicitar código",
    });
  }
});

// ═════════════════════════════════════════════════════════
// ELIMINAR SESIÓN (resetear bot)
// ═════════════════════════════════════════════════════════
router.delete("/bot/sesion", (_req, res) => {
  try {
    if (fs.existsSync(AUTH_FOLDER)) {
      fs.rmSync(AUTH_FOLDER, { recursive: true, force: true });
      fs.mkdirSync(AUTH_FOLDER, { recursive: true });
    }
    res.json({
      ok: true,
      mensaje: "Sesión eliminada. Reinicia el servidor para generar nuevo QR o código.",
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      mensaje: err instanceof Error ? err.message : "Error al eliminar sesión",
    });
  }
});

// ═════════════════════════════════════════════════════════
// PROCESAR PAGO (desde Tasker)
// ═════════════════════════════════════════════════════════
router.post("/bot/pago", async (req, res) => {
  if (!verificarToken(req, res)) return;

  const { nombreCliente, telefono, usuario, contrasena, plan, monto, fecha } =
    req.body;

  if (!nombreCliente || !telefono || !usuario || !contrasena) {
    res.status(400).json({
      ok: false,
      mensaje: "Faltan campos: nombreCliente, telefono, usuario, contrasena",
    });
    return;
  }

  try {
    const resultado = await procesarPago({
      nombreCliente,
      telefono,
      usuario,
      contrasena,
      plan,
      monto,
      fecha,
    });
    res.json(resultado);
  } catch (error) {
    console.error("Error procesando pago:", error);
    res.status(500).json({
      ok: false,
      mensaje: error instanceof Error ? error.message : "Error interno del servidor",
    });
  }
});

// ═════════════════════════════════════════════════════════
// ENVIAR MENSAJE PERSONALIZADO
// ═════════════════════════════════════════════════════════
router.post("/bot/mensaje", async (req, res) => {
  if (!verificarToken(req, res)) return;

  const { telefono, mensaje } = req.body;

  if (!telefono || !mensaje) {
    res.status(400).json({
      ok: false,
      mensaje: "Se requiere: telefono y mensaje",
    });
    return;
  }

  try {
    await enviarMensaje(telefono, mensaje);
    res.json({
      ok: true,
      mensaje: "Mensaje enviado correctamente",
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      mensaje: err instanceof Error ? err.message : "Error al enviar mensaje",
    });
  }
});

// ═════════════════════════════════════════════════════════
// ENVIAR IMAGEN
// ═════════════════════════════════════════════════════════
router.post("/bot/imagen", async (req, res) => {
  if (!verificarToken(req, res)) return;

  const { telefono, url, pie } = req.body;

  if (!telefono || !url) {
    res.status(400).json({
      ok: false,
      mensaje: "Se requiere: telefono y url (HTTPS)",
    });
    return;
  }

  if (!url.startsWith("https://")) {
    res.status(400).json({
      ok: false,
      mensaje: "La URL debe comenzar con https://",
    });
    return;
  }

  try {
    const resultado = await enviarImagenPersonalizada(telefono, url, pie);
    res.json(resultado);
  } catch (err) {
    res.status(500).json({
      ok: false,
      mensaje: err instanceof Error ? err.message : "Error al enviar imagen",
    });
  }
});

// ═════════════════════════════════════════════════════════
// ENVIAR VIDEO
// ═════════════════════════════════════════════════════════
router.post("/bot/video", async (req, res) => {
  if (!verificarToken(req, res)) return;

  const { telefono, url, pie } = req.body;

  if (!telefono || !url) {
    res.status(400).json({
      ok: false,
      mensaje: "Se requiere: telefono y url (HTTPS)",
    });
    return;
  }

  if (!url.startsWith("https://")) {
    res.status(400).json({
      ok: false,
      mensaje: "La URL debe comenzar con https://",
    });
    return;
  }

  try {
    const resultado = await enviarVideoPersonalizado(telefono, url, pie);
    res.json(resultado);
  } catch (err) {
    res.status(500).json({
      ok: false,
      mensaje: err instanceof Error ? err.message : "Error al enviar video",
    });
  }
});

// ═════════════════════════════════════════════════════════
// PING (para UptimeRobot)
// ═════════════════════════════════════════════════════════
router.get("/ping", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
