import fetch from "node-fetch";

export async function sendWebhook(content) {
  const url = process.env.DISCORD_WEBHOOK;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
  } catch (e) {
    console.error("Webhook error:", e.message);
  }
}
