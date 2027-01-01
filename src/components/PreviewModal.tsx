"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

interface PreviewModalContextValue {
  openPreview: (pageName: string) => void;
  closePreview: () => void;
}

const PreviewModalContext = createContext<PreviewModalContextValue | null>(null);

export function usePreviewModal() {
  const ctx = useContext(PreviewModalContext);
  if (!ctx) {
    throw new Error("usePreviewModal must be used inside PreviewModalProvider");
  }
  return ctx;
}

export function PreviewModalProvider({ children }: { children: ReactNode }) {
  const [pageName, setPageName] = useState<string | null>(null);

  const openPreview = useCallback((name: string) => {
    setPageName(name);
  }, []);

  const closePreview = useCallback(() => {
    setPageName(null);
  }, []);

  return (
    <PreviewModalContext.Provider value={{ openPreview, closePreview }}>
      {children}
      <PreviewModal pageName={pageName} onClose={closePreview} />
    </PreviewModalContext.Provider>
  );
}

export function PreviewModal({
  pageName,
  onClose,
}: {
  pageName: string | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = pageName !== null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && pageName && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-[160] flex items-center justify-center bg-[#140E0C]/65 p-4 backdrop-blur-sm sm:p-6"
          aria-hidden="false"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
            aria-describedby="preview-modal-desc"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border-strong/80 bg-card shadow-editorial"
          >
            {/* Subtle top heritage accent bar */}
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-maroon-deep via-saffron to-maroon"
            />

            {/* Close X icon */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview notice"
              className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/80 text-muted-foreground transition-colors hover:border-maroon hover:bg-maroon-soft hover:text-maroon focus:outline-none focus:ring-2 focus:ring-saffron/40"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="p-6 pt-7 sm:p-8 sm:pt-9">
              {/* Top pill badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-saffron/35 bg-saffron-soft px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-maroon-deep">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-saffron" />
                <span>HOMEPAGE CONCEPT PREVIEW</span>
              </div>

              {/* Heading */}
              <h2
                id="preview-modal-title"
                className="mt-5 pr-6 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-[2rem]"
              >
                {pageName}{" "}
                <span className="italic text-gradient-gold">Page</span>
              </h2>

              {/* Body copy */}
              <p
                id="preview-modal-desc"
                className="mt-3.5 text-sm leading-[1.75] text-muted-foreground sm:text-[0.95rem]"
              >
                You are currently viewing the homepage design concept for Saraswati Vidya Mandir.
                The dedicated{" "}
                <span className="font-semibold text-foreground">{pageName}</span> page &mdash; with
                complete school content, official CBSE documents, and Sarvana ERP integration
                &mdash; will be built as part of the full website.
              </p>

              {/* Action button */}
              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center rounded-full bg-maroon px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-maroon-deep hover:shadow-card focus:outline-none focus:ring-2 focus:ring-saffron/50 sm:w-auto"
                >
                  Got it
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
