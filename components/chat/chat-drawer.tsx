"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, ShieldCheck, X } from "lucide-react";
import { ProductArt } from "@/components/product/product-art";
import { useMarketplace } from "@/components/providers/marketplace-provider";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/cn";

export function ChatDrawer() {
  const { chatProduct, closeChat, notify } = useMarketplace();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!chatProduct) return;
    previouslyFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setMessage("");
    setSent(false);
    document.body.classList.add("has-overlay");
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 50);
    const getFocusableElements = () => {
      const dialog = dialogRef.current;
      if (!dialog) return [];
      return Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeChat();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      if (!dialog.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("has-overlay");
      window.removeEventListener("keydown", onKeyDown);
      const previous = previouslyFocusedRef.current;
      previouslyFocusedRef.current = null;
      if (previous?.isConnected) previous.focus();
    };
  }, [chatProduct, closeChat]);

  if (!chatProduct) return null;

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setMessage("");
    notify("Demo message added. No message was sent outside this prototype.", "success");
  };

  return (
    <div className="chat-layer">
      <button className="chat-backdrop" type="button" aria-label="Close chat" onClick={closeChat} />
      <section ref={dialogRef} className="chat-drawer" role="dialog" aria-modal="true" aria-labelledby="chat-title" tabIndex={-1}>
        <header className="chat-drawer__header">
          <div>
            <span className="eyebrow">Chat with seller</span>
            <h2 id="chat-title">Ask {chatProduct.seller.name.split(" ")[0]} a question</h2>
          </div>
          <button ref={closeRef} type="button" className="icon-button" onClick={closeChat} aria-label="Close chat">
            <X size={20} />
          </button>
        </header>
        <div className="chat-product">
          <ProductArt kind={chatProduct.art} title={chatProduct.title} color={chatProduct.color} accent={chatProduct.accent} className="chat-product__art" imageSrc={chatProduct.imageSrc} imageAlt={chatProduct.imageAlt} />
          <div>
            <p>{chatProduct.title}</p>
            <strong>{formatPrice(chatProduct.price)}</strong>
            <span>{chatProduct.condition} · {chatProduct.location}</span>
          </div>
        </div>
        <div className="chat-thread" aria-live="polite">
          <div className="chat-bubble chat-bubble--seller">
            <span>{chatProduct.seller.name.split(" ")[0]}</span>
            <p>Hi! Yes, it&apos;s still available. Let me know what you&apos;d like to know.</p>
            <time>Just now</time>
          </div>
          {sent && (
            <div className="chat-bubble chat-bubble--you">
              <span>You</span>
              <p>Thanks! I&apos;ll send my question in this demo thread.</p>
              <time>Just now</time>
            </div>
          )}
        </div>
        <div className="chat-suggestions" aria-label="Suggested messages">
          {["Is this still available?", "Can I meet this week?", "Would you take an offer?"].map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => setMessage(suggestion)}>{suggestion}</button>
          ))}
        </div>
        <form className="chat-composer" onSubmit={sendMessage}>
          <label htmlFor="chat-message" className="sr-only">Message</label>
          <input
            id="chat-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write a friendly message…"
            autoComplete="off"
          />
          <Button type="submit" size="icon" aria-label="Send message" disabled={!message.trim()}>
            <ArrowUp size={19} />
          </Button>
        </form>
        <p className={cn("chat-safety")}>
          <ShieldCheck size={15} aria-hidden="true" /> Keep conversations and payments inside the marketplace.
        </p>
      </section>
    </div>
  );
}
