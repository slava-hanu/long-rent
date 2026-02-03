import { useState } from "react";

const FUNCTION_URL =
  "https://us-central1-long-rent-7d489-4f5b4.cloudfunctions.net/sendTelegramMessage";

export default function App() {
  const [status, setStatus] = useState("");

  const send = async () => {
    try {
      setStatus("Отправляю...");
      const r = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "привет" }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.error ?? "Request failed");
      setStatus("✅ Ушло в Telegram!");
    } catch (e: unknown) {
      setStatus("❌ " + (e instanceof Error ? e.message : String(e)));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={send}>Отправить "привет"</button>
      <div style={{ marginTop: 12 }}>{status}</div>
    </div>
  );
}
