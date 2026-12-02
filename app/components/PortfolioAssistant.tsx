"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X, Sparkles } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; text: string };
const suggestions = ["Tell me about KaamWala AI", "What are Husban's core skills?", "Explain the SmartBin project"];

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: "Hi! I'm Husban's portfolio assistant. Ask me about his projects, technical skills, education or experience." },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);

  async function sendMessage(event?: FormEvent<HTMLFormElement>, suggested?: string) {
    event?.preventDefault();
    const question = (suggested ?? input).trim();
    if (!question || loading) return;

    const nextMessages = [...messages, { role: "user" as const, text: question }];
    setMessages(nextMessages);
    setInput("");
    setNotice("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.filter((message, index) => !(index === 0 && message.role === "assistant")).slice(-9).map(({ role, text }) => ({ role, text })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant could not respond right now.");
      setMessages((current) => [...current, { role: "assistant", text: data.reply }]);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="portfolio-assistant-root">
      {open && (
        <section className="assistant-panel" aria-label="Portfolio AI assistant">
          <header className="assistant-header">
            <div className="assistant-avatar"><Bot size={19} /></div>
            <div><strong>Portfolio Assistant</strong><span><i /> Ask about Husban's work</span></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"><X size={19} /></button>
          </header>
          <div className="assistant-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`assistant-message ${message.role}`}>
                {message.text}
              </div>
            ))}
            {loading && <div className="assistant-message assistant"><span className="assistant-typing">Thinking<span>.</span><span>.</span><span>.</span></span></div>}
            {notice && <p className="assistant-notice" role="alert">{notice}</p>}
            <div ref={endRef} />
          </div>
          {messages.length === 1 && (
            <div className="assistant-suggestions">
              {suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void sendMessage(undefined, suggestion)}>{suggestion}</button>)}
            </div>
          )}
          <form className="assistant-form" onSubmit={(event) => void sendMessage(event)}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me something..." aria-label="Ask the portfolio assistant" maxLength={1000} />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message"><Send size={17} /></button>
          </form>
          <p className="assistant-footnote"><Sparkles size={11} /> AI-generated answers based on portfolio information</p>
        </section>
      )}
      <button type="button" className="assistant-launcher" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"} aria-expanded={open}>
        {open ? <X size={22} /> : <><MessageCircle size={20} /><span>Ask AI</span></>}
      </button>
    </div>
  );
}
