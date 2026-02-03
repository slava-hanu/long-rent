import { useState } from "react";

const FUNCTION_URL = "https://sendtelegrammessage-5jyi54pfeq-uc.a.run.app";

export default function App() {
  const [status, setStatus] = useState("");

  const send = async () => {
    try {
      setStatus("Отправляю...");

      const r = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "Sure!" }),
      });

      // иногда функция может вернуть не-JSON при ошибке — перестрахуемся
      const text = await r.text();
      let data: any = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { raw: text };
      }

      if (!r.ok) {
        console.error("Function error:", data);
        throw new Error(data?.error ?? `HTTP ${r.status}`);
      }

      setStatus("✅ Ушло в Telegram!");
      console.log("OK:", data);
    } catch (e: unknown) {
      setStatus("❌ " + (e instanceof Error ? e.message : String(e)));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={send} style={{ padding: "10px 14px" }}>
        Send “Sure!”
      </button>
      <div style={{ marginTop: 12 }}>{status}</div>
    </div>
  );
}
