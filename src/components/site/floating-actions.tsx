"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const [whatsapp, setWhatsapp] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/homepage/contact-info`)
      .then((r) => r.json())
      .then((data) => {
        // Check social map for WhatsApp link, fallback to deriving from phone
        const wa =
          data?.social?.whatsapp ||
          data?.social?.WhatsApp ||
          (data?.phone ? `https://wa.me/${data.phone.replace(/\D/g, "")}` : null);
        setWhatsapp(wa);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "grid h-12 w-12 place-items-center rounded-full border border-border bg-background/80 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:text-primary",
          show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Chat on WhatsApp"
          className="group flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3.5 font-semibold text-white shadow-lift transition-transform duration-300 hover:-translate-y-1"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm transition-all duration-300 group-hover:max-w-[9rem] sm:inline">
            Chat with us
          </span>
        </a>
      )}
    </div>
  );
}
