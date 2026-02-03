import { onRequest } from "firebase-functions/v2/https";
import axios from "axios";

export const sendTelegramMessage = onRequest(
  { region: "us-central1", cors: true, secrets: ["TG_TOKEN", "TG_CHAT_ID"] },
  async (req, res) => {
    try {
      const token = process.env.TG_TOKEN;
      const chatId = process.env.TG_CHAT_ID;

      if (!token || !chatId) {
        res.status(500).json({ ok: false, error: "Missing TG_TOKEN/TG_CHAT_ID" });
        return;
      }

      const text = String(req.body?.text ?? "Привет из Firebase!");

      await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
        chat_id: chatId,
        text,
      });

      res.status(200).json({ ok: true });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      res.status(500).json({ ok: false, error: msg });
    }
  }
);
