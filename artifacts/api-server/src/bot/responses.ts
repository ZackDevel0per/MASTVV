/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║      RESPUESTAS PERSONALIZADAS DEL BOT - EDITABLE        ║
 * ║    Modifica aquí todos los mensajes del bot sin           ║
 * ║    tocar la lógica. Puedes agregar fotos, videos, etc.    ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * DONDE EDITAR PLANES:
 * 1. Todos los textos de planes están aquí (responses.ts)
 * 2. Los precios y información están en: src/bot/planes.ts
 * 3. Para reiniciar sin desconectar: Solo reinicia el workflow desde Replit
 */

/**
 * Tipos de respuesta:
 * - text: Mensaje de texto simple
 * - image: Foto/imagen
 * - video: Video
 * - document: Archivo
 */

export interface RespuestaMedia {
  tipo: "text" | "image" | "video" | "document";
  contenido: string;
  caption?: string;
}

export interface RespuestaBot {
  tipo: RespuestaMedia["tipo"][];
  contenido: (RespuestaMedia | string)[];
}

// ═══════════════════════════════════════════════════════════
// SALUDO INICIAL
// ═══════════════════════════════════════════════════════════
export const SALUDO_INICIAL = `👋 *¡Hola! Bienvenido a ZKTV*

Somos tu mejor opción en entretenimiento en línea.

📺 *¿Qué quieres hacer?*

*1️⃣* → Ver planes disponibles
*2️⃣* → Conocer nuestras características
*3️⃣* → Soporte técnico
*4️⃣* → Activar mi servicio
*5️⃣* → 🎁 Probar gratis el servicio

_Escribe el número que prefieres_ ⬇️`;

// ═══════════════════════════════════════════════════════════
// RESPUESTAS POR NÚMERO/LETRA
// ═══════════════════════════════════════════════════════════

export const RESPUESTAS_NUMEROS: Record<string, RespuestaMedia[]> = {
  // ═══════════════════════════════════════════════════════════
  // OPCIÓN 5: PROBAR GRATIS
  // ═══════════════════════════════════════════════════════════
  "5": [
    {
      tipo: "text",
      contenido: `🎁 *Prueba ZKTV GRATIS*

Puedes probar nuestro servicio sin costo. Elige la duración de tu demo:

*DEMO1H* → Prueba de *1 hora* (completa)
*DEMO3H* → Prueba de *3 horas* (completa)

_Solo escribe la opción y ¡listo! Recibirás tus credenciales al instante._ ⚡

*1* → Volver al menú`,
    },
  ],

  "DEMO1H": [{ tipo: "text", contenido: "⏳ _Creando tu cuenta demo de 1 hora..._" }],
  "DEMO3H": [{ tipo: "text", contenido: "⏳ _Creando tu cuenta demo de 3 horas..._" }],

  // ═══════════════════════════════════════════════════════════
  // OPCIÓN 1: PLANES
  // ═══════════════════════════════════════════════════════════
  "1": [
    {
      tipo: "text",
      contenido: `📱 *¿Para cuántos dispositivos requiere el servicio?*

*P️⃣* → 1 dispositivo
*Q️⃣* → 2 dispositivos
*R️⃣* → 3 dispositivos

_Selecciona la opción que necesitas_`,
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // PLANES 1 DISPOSITIVO (Letra P)
  // ═══════════════════════════════════════════════════════════
  "P": [
    {
      tipo: "text",
      contenido: `📺 *Planes - 1 Dispositivo*

💰 *1 MES* → Bs 29
💰 *3 MESES* → Bs 82
💰 *6 MESES* → Bs 155 (+1 mes gratis = 7 meses)
💰 *12 MESES* → Bs 300 (+2 meses gratis = 14 meses)

*P1* → Contratar 1 mes (Bs 29)
*P2* → Contratar 3 meses (Bs 82)
*P3* → Contratar 6 meses (Bs 155)
*P4* → Contratar 12 meses (Bs 300)`,
    },
  ],

  "P1": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 1 Dispositivo - 1 Mes*
💰 Bs 29

Para completar tu activación:
1. Realiza un pago de *Bs 29*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "P2": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 1 Dispositivo - 3 Meses*
💰 Bs 82

Para completar tu activación:
1. Realiza un pago de *Bs 82*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "P3": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 1 Dispositivo - 6 Meses*
💰 Bs 155 🎁 +1 mes gratis (Total: 7 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 155*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "P4": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 1 Dispositivo - 12 Meses*
💰 Bs 300 🎁 +2 meses gratis (Total: 14 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 300*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // PLANES 2 DISPOSITIVOS (Letra Q)
  // ═══════════════════════════════════════════════════════════
  "Q": [
    {
      tipo: "text",
      contenido: `📺 *Planes - 2 Dispositivos*

💰 *1 MES* → Bs 35
💰 *3 MESES* → Bs 100
💰 *6 MESES* → Bs 190 (+1 mes gratis = 7 meses)
💰 *12 MESES* → Bs 380 (+2 meses gratis = 14 meses)

*Q1* → Contratar 1 mes (Bs 35)
*Q2* → Contratar 3 meses (Bs 100)
*Q3* → Contratar 6 meses (Bs 190)
*Q4* → Contratar 12 meses (Bs 380)`,
    },
  ],

  "Q1": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 2 Dispositivos - 1 Mes*
💰 Bs 35

Para completar tu activación:
1. Realiza un pago de *Bs 35*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "Q2": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 2 Dispositivos - 3 Meses*
💰 Bs 100

Para completar tu activación:
1. Realiza un pago de *Bs 100*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "Q3": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 2 Dispositivos - 6 Meses*
💰 Bs 190 🎁 +1 mes gratis (Total: 7 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 190*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "Q4": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 2 Dispositivos - 12 Meses*
💰 Bs 380 🎁 +2 meses gratis (Total: 14 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 380*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // PLANES 3 DISPOSITIVOS (Letra R)
  // ═══════════════════════════════════════════════════════════
  "R": [
    {
      tipo: "text",
      contenido: `📺 *Planes - 3 Dispositivos*

💰 *1 MES* → Bs 40
💰 *3 MESES* → Bs 115
💰 *6 MESES* → Bs 225 (+1 mes gratis = 7 meses)
💰 *12 MESES* → Bs 440 (+2 meses gratis = 14 meses)

*R1* → Contratar 1 mes (Bs 40)
*R2* → Contratar 3 meses (Bs 115)
*R3* → Contratar 6 meses (Bs 225)
*R4* → Contratar 12 meses (Bs 440)`,
    },
  ],

  "R1": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 3 Dispositivos - 1 Mes*
💰 Bs 40

Para completar tu activación:
1. Realiza un pago de *Bs 40*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "R2": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 3 Dispositivos - 3 Meses*
💰 Bs 115

Para completar tu activación:
1. Realiza un pago de *Bs 115*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "R3": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 3 Dispositivos - 6 Meses*
💰 Bs 225 🎁 +1 mes gratis (Total: 7 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 225*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  "R4": [
    {
      tipo: "text",
      contenido: `✅ *Plan Seleccionado: 3 Dispositivos - 12 Meses*
💰 Bs 440 🎁 +2 meses gratis (Total: 14 meses)

Para completar tu activación:
1. Realiza un pago de *Bs 440*
2. Espera validación automática
3. Recibirás tus credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  // ═══════════════════════════════════════════════════════════
  // OTRAS OPCIONES
  // ═══════════════════════════════════════════════════════════
  "2": [
    {
      tipo: "text",
      contenido: `✨ *¿Por qué elegirnos?*

✅ Streaming sin interrupciones
✅ Señal HD y 4K disponible
✅ Miles de películas y series
✅ Acceso desde cualquier dispositivo
✅ Múltiples dispositivos simultáneamente
✅ Cancelación sin penalización
✅ Pago seguro y rápido
✅ Atención al cliente 24/7

_Contrata ahora y obtén 7 días gratis_ 🎁

*1* → Volver al menú`,
    },
  ],

  "3": [
    {
      tipo: "text",
      contenido: `🆘 *Centro de Soporte ZKTV*

📞 Teléfono: +591 XXXX-XXXX
💬 WhatsApp: +591 XXXX-XXXX
📧 Email: soporte@zktv.bo
🕐 Atención: 24/7

*1* → Volver al menú`,
    },
  ],

  "4": [
    {
      tipo: "text",
      contenido: `🔐 *Activar tu Servicio*

Ya tienes una cuenta registrada. 

💰 Para activarla necesitas realizar un pago.

_¿Ya realizaste tu pago?_

Si es así, escribe *CONFIRMAR* para validar.

*1* → Volver al menú`,
    },
  ],
};

// ═══════════════════════════════════════════════════════════
// RESPUESTA POR DEFECTO
// ═══════════════════════════════════════════════════════════
export const RESPUESTA_DESCONOCIDA = `❓ No entendí ese mensaje.

Escribe uno de estos números:
*1* → Ver planes
*2* → Características
*3* → Soporte
*4* → Activar servicio

O escribe *AYUDA* para más opciones.`;

// ═══════════════════════════════════════════════════════════
// RESPUESTA AL ACTIVAR LA CUENTA
// ═══════════════════════════════════════════════════════════
export const ACTIVACION_EXITOSA = (datos: {
  usuario: string;
  contrasena: string;
  plan?: string;
  servidor?: string;
}) => `
🎉 *¡Tu cuenta está ACTIVA!*

🎬 *Bienvenido a ZKTV*

🔐 *Credenciales de acceso:*
👤 Usuario: \`${datos.usuario}\`
🔑 Contraseña: \`${datos.contrasena}\`

📺 *Plan contratado:* ${datos.plan || "Plan Activo"}
🌐 *Servidor:* ${datos.servidor || "http://mtv.bo:80"}

_Puedes acceder desde la web, Smart TV o app mobile_

¿Necesitas ayuda? Escribe *3* para soporte.
`;

// ═══════════════════════════════════════════════════════════
// COMANDOS ESPECIALES
// ═══════════════════════════════════════════════════════════
export const COMANDOS_ESPECIALES: Record<string, RespuestaMedia[]> = {
  AYUDA: [
    {
      tipo: "text",
      contenido: `📋 *Comandos disponibles:*

*Menú Principal:*
*1* → Ver planes
*2* → Características
*3* → Soporte
*4* → Activar

*Seleccionar dispositivos:*
*P* → 1 dispositivo
*Q* → 2 dispositivos
*R* → 3 dispositivos

*Planes (1 dispositivo):*
*P1, P2, P3, P4*

*Planes (2 dispositivos):*
*Q1, Q2, Q3, Q4*

*Planes (3 dispositivos):*
*R1, R2, R3, R4*

*Otros:*
*HOLA* → Volver al inicio
*AYUDA* → Ver esto
*ESTADO* → Ver mi cuenta`,
    },
  ],

  ESTADO: [
    {
      tipo: "text",
      contenido: `📊 *Estado de tu Cuenta*

Tu cuenta está en el sistema.

_Para activarla necesitas:_
💰 Realizar un pago
✅ Recibir validación automática
🔓 Obtener credenciales

_¿Ya pagaste?_ Escribe: CONFIRMAR

*1* → Volver al menú`,
    },
  ],

  HOLA: [
    {
      tipo: "text",
      contenido: SALUDO_INICIAL,
    },
  ],
};

// ═══════════════════════════════════════════════════════════
// PALABRAS CLAVE PARA SALUDOS
// ═══════════════════════════════════════════════════════════
export const PALABRAS_SALUDO = [
  "HOLA",
  "HI",
  "BUENOS",
  "BUENOS DÍAS",
  "BUENOS DÍAs",
  "BUENOS DIAS",
  "BUENAS",
  "BUENAS NOCHES",
  "BUENAS TARDES",
  "BUENA NOCHE",
  "BUENA TARDE",
  "BUEN DÍA",
  "BUEN DIA",
  "HOLA BUENOS",
  "INICIO",
  "START",
  "HELP",
  "INFORMACIÓN",
  "INFORMACION",
  "QUIERO INFORMACIÓN",
  "QUIERO INFORMACION",
  "MÁS INFORMACIÓN",
  "MAS INFORMACION",
  "DAME INFO",
  "¿CUÁLES SON LOS PLANES?",
  "CUALES SON LOS PLANES",
  "QUE OFRECES",
  "QUE PLANES TIENES",
  "PLANES",
  "CONTRATAR",
  "QUIERO CONTRATAR",
  "QUIERO SUSCRIBIRME",
  "SUSCRIPCIÓN",
  "SUSCRIPCION",
  "SUBSCRIBE",
  "PRECIO",
  "PRECIOS",
  "COSTO",
  "CUÁNTO CUESTA",
  "CUANTO CUESTA",
  "VALOR",
  "🤖",
];

/**
 * Reemplaza las variables {{variable}} en un mensaje con valores reales.
 */
export function formatearMensaje(
  plantilla: string,
  vars: Record<string, string | undefined>
): string {
  return plantilla.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}
