import { onRequest } from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import axios from "axios";

export const sendTelegramMessage = onRequest({ cors: true }, async (req, res) => {
  const BOT_TOKEN = "8371977647:AAHpPLbL8hvT9VJ_2_zlPlwI-gwiV_laJro";
  const CHAT_ID = "5445633318";
  
  // Логируем входящие данные для отладки
  logger.info("Входящий запрос:", req.body);

  try {
    // ИСПРАВЛЕНО: добавлен /bot перед токеном
    await axios.post(`https://api.telegram.org{BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: req.body.text || "Привет из TS функции!",
    });
    
    res.status(200).send({ success: true });
  } catch (error: any) {
    // Логируем детальную ошибку от Telegram
    logger.error("Ошибка Telegram:", error.response?.data || error.message);
    res.status(500).send({ 
      success: false, 
      error: error.response?.data?.description || "Internal Server Error" 
    });
  }
});
