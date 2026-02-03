"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendTelegramMessage = void 0;
const https_1 = require("firebase-functions/v2/https");
const axios_1 = __importDefault(require("axios"));
exports.sendTelegramMessage = (0, https_1.onRequest)({ region: "us-central1", cors: true, secrets: ["TG_TOKEN", "TG_CHAT_ID"] }, async (req, res) => {
    var _a, _b;
    try {
        const token = process.env.TG_TOKEN;
        const chatId = process.env.TG_CHAT_ID;
        if (!token || !chatId) {
            res.status(500).json({ ok: false, error: "Missing TG_TOKEN/TG_CHAT_ID" });
            return;
        }
        const text = String((_b = (_a = req.body) === null || _a === void 0 ? void 0 : _a.text) !== null && _b !== void 0 ? _b : "Привет из Firebase!");
        await axios_1.default.post(`https://api.telegram.org/bot${token}/sendMessage`, {
            chat_id: chatId,
            text,
        });
        res.status(200).json({ ok: true });
    }
    catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        res.status(500).json({ ok: false, error: msg });
    }
});
//# sourceMappingURL=index.js.map