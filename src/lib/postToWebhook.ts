export type RequestData = {
  name: string;
  email: string;
  phone?: string | null;
  category: "Consultation" | "Demo" | "Technical Support";
  message: string;
};

export async function postToWebhook(data: RequestData) {
  const page = typeof window !== "undefined" ? window.location.pathname : "/";
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "server";
  const source = "FlowBridge-Website";

  const body = {
    source,
    timestamp: new Date().toISOString(),
    payload: {
      ...data,
      phone: data.phone || null,
      page,
      userAgent,
    },
  };

const url = (
import.meta as unknown as { env?: { VITE_N8N_WEBHOOK_URL?: string } }
).env?.VITE_N8N_WEBHOOK_URL ||
"https://n8n-hxxkvjpy.ap-southeast-1.clawcloudrun.com/webhook-test/92353a61-2c73-401c-a21c-839b3ef112dc";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: controller.signal,
  }).catch((err) => {
    clearTimeout(timeoutId);
    throw new Error(err?.message || "Network error");
  });

  clearTimeout(timeoutId);

  if (!res || !res.ok) {
    const text = res ? await res.text().catch(() => "") : "";
    throw new Error(`Webhook error ${res?.status || ""} ${res?.statusText || ""} ${text}`.trim());
  }

  try {
    return await res.json();
  } catch {
    return { ok: true };
  }
}
