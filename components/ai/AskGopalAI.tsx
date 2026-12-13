"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";
import {
  AiChatMessage,
  STARTER_PROMPTS,
  sendAiMessage,
} from "@/services/aiService";

export function AskGopalAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const nextIdRef = useRef(1);
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste! I am Gopal AI. Ask me about our churnas, herbal oils, pack sizes, or shipping.",
    },
  ]);

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userId = nextIdRef.current++;
    const userMsg: AiChatMessage = {
      id: `user-${userId}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await sendAiMessage(trimmed);
      const aiId = nextIdRef.current++;
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${aiId}`,
          role: "assistant",
          content: reply,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSend(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-gutter-sm">
      {isOpen && (
        <section
          aria-label="Ask Gopal AI chat"
          className="w-[340px] sm:w-[380px] max-h-[500px] rounded-xl bg-surface-container-lowest border border-outline-variant shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary text-on-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-2">
            <div className="flex items-center gap-gutter-sm">
              <div className="relative w-7 h-7 rounded-full overflow-hidden bg-surface-container-lowest shrink-0">
                <Image
                  src="/images/logo2.jpeg"
                  alt="Gopal AI"
                  fill
                  sizes="28px"
                  className="object-cover scale-125"
                />
              </div>
              <div>
                <h2 className="font-title text-title-sm text-on-primary">
                  Ask Gopal AI
                </h2>
                <p className="font-body text-[11px] text-on-primary-container">
                  Apothecary Assistant (Preview)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Ask Gopal AI"
              className="w-8 h-8 rounded-full hover:bg-primary-container flex items-center justify-center text-on-primary cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-gutter-md flex flex-col gap-gutter-sm bg-surface">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-lg px-3.5 py-2.5 font-body text-body-sm ${
                  msg.role === "user"
                    ? "self-end bg-primary text-on-primary"
                    : "self-start bg-surface-container-lowest border border-outline-variant text-on-surface"
                }`}
              >
                {msg.content}
              </div>
            ))}

            {isLoading && (
              <div className="self-start rounded-lg px-3.5 py-2 bg-surface-container-lowest border border-outline-variant font-body text-body-sm text-on-surface-variant">
                Thinking...
              </div>
            )}

            {/* Starter Prompts */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void handleSend(prompt)}
                    className="rounded-full bg-surface-container-lowest border border-outline-variant px-3 py-1 font-label text-label-sm text-primary hover:bg-surface-container-low transition-colors cursor-pointer text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-gutter-sm border-t border-outline-variant bg-surface-container-lowest flex items-center gap-gutter-xs"
          >
            <label htmlFor="gopal-ai-input" className="sr-only">
              Ask a question
            </label>
            <input
              id="gopal-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about herbs, oils, shipping..."
              className="flex-1 min-w-0 rounded-full bg-surface border border-outline-variant px-4 py-2 font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container disabled:opacity-50 cursor-pointer shrink-0"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-gutter-xs rounded-full bg-primary text-on-primary px-5 py-3 font-label text-label-md shadow-lg hover:bg-primary-container transition-all duration-state-change cursor-pointer"
      >
        <svg
          className="w-4 h-4 text-tertiary-container"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
        <span>Ask Gopal AI</span>
      </button>
    </div>
  );
}
