import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "system";
  text: string;
}

const WebChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [method, setMethod] = useState<"GET" | "POST">("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState(() => JSON.stringify({ hello: "world" }, null, 2));
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = (role: Message["role"], text: string) =>
    setMessages((prev) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, role, text }, ...prev]);

  const handleSend = async () => {
    if (!url) {
      toast({ title: "Missing URL", description: "Please enter a valid URL to request." });
      return;
    }

    setIsLoading(true);
    addMessage("user", `${method} ${url}${method === "POST" ? `\n\n${body}` : ""}`);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);

      const headers: Record<string, string> = {};
      let fetchBody: BodyInit | undefined = undefined;
      if (method === "POST") {
        headers["Content-Type"] = "application/json";
        try {
          fetchBody = JSON.stringify(JSON.parse(body));
        } catch (e) {
          clearTimeout(timeout);
          toast({ title: "Invalid JSON", description: "Body must be valid JSON." });
          setIsLoading(false);
          return;
        }
      }

      const res = await fetch(url, {
        method,
        headers,
        body: fetchBody,
        signal: controller.signal,
      });
      clearTimeout(timeout);

      const text = await res.text();
      const pretty = (() => {
        try { return JSON.stringify(JSON.parse(text), null, 2); } catch { return text; }
      })();

      if (!res.ok) {
        addMessage("system", `HTTP ${res.status} ${res.statusText}\n\n${pretty}`);
        toast({ title: "Request failed", description: `${res.status} ${res.statusText}` });
      } else {
        addMessage("system", pretty);
        toast({ title: "Request succeeded", description: `HTTP ${res.status}` });
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Network error or CORS blocked this request.";
      addMessage("system", message);
      toast({ title: "Network error", description: "Check CORS or the URL and try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="request-form" className="container mx-auto px-6 py-16">
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Web Chat (GET/POST)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid md:grid-cols-[120px_1fr] gap-4">
            <Select value={method} onValueChange={(v: "GET" | "POST") => setMethod(v)}>
              <SelectTrigger aria-label="HTTP Method">
                <SelectValue placeholder="Method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="https://api.example.com/endpoint"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-label="Request URL"
            />
          </div>

          {method === "POST" && (
            <div>
              <label className="block text-sm mb-2" htmlFor="body">JSON Body</label>
              <Textarea id="body" rows={6} value={body} onChange={(e) => setBody(e.target.value)} />
            </div>
          )}

          <div className="flex items-center gap-3">
            <Button variant="hero" size="lg" onClick={handleSend} disabled={isLoading} aria-disabled={isLoading}>
              {isLoading ? "Sending…" : "Send"}
            </Button>
            <span className="text-xs text-muted-foreground">Note: Some endpoints may block browser requests (CORS).</span>
          </div>

          <div className="mt-6 grid gap-3" aria-live="polite">
            {messages.length === 0 && (
              <p className="text-sm text-muted-foreground">No messages yet. Enter a URL and send a request.</p>
            )}
            {messages.map((m) => (
              <div key={m.id} className="rounded-md border p-3">
                <div className="text-xs text-muted-foreground mb-1">{m.role === "user" ? "You" : "System"}</div>
                <pre className="whitespace-pre-wrap break-words text-sm">{m.text}</pre>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default WebChat;
