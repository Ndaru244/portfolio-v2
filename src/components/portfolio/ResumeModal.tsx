"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Code2, FileText, Palette, X } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import Button from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
}

const resumes = [
  { key: "uiux", path: "/cv/cv-uiux", icon: Palette },
  { key: "softwareEngineer", path: "/cv/cv-dev", icon: Code2 },
  { key: "fullResume", path: "/cv/cv-ndaru-santosa-resume", icon: FileText },
] as const;

type Resume = (typeof resumes)[number];

async function loadPreview(path: string, signal: AbortSignal) {
  const source = process.env.NODE_ENV === "development" ? `${path}.html` : path;
  const response = await fetch(source, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("CV unavailable");
  const doc = new DOMParser().parseFromString(await response.text(), "text/html");
  const page = doc.querySelector(".page");
  if (!page) throw new Error("Invalid CV");
  doc.querySelector("base")?.setAttribute("href", new URL("/cv/", location.origin).href);
  doc.body.replaceChildren(page);
  return "<!doctype html>" + doc.documentElement.outerHTML;
}

function ResumePreview({ resume, onClose }: { resume: Resume; onClose: () => void }) {
  const { t } = useLanguage();
  const frame = useRef<HTMLIFrameElement>(null);
  const [html, setHtml] = useState<string | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const pdf = `${resume.path}.pdf`;
  const url = new URL(pdf, window.location.origin).href;

  useEffect(() => {
    const controller = new AbortController();
    loadPreview(resume.path, controller.signal)
      .then(setHtml)
      .catch(() => {
        if (!controller.signal.aborted) setHtml("");
      });
    return () => controller.abort();
  }, [resume.path]);

  useEffect(() => {
    const container = viewport.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / 794, height / 1123));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [html]);

  const zoom = zoomed ? Math.max(1, scale * 1.5) : scale;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  return (
    <>
      {html ? (
        <div ref={viewport} className="flex min-h-0 flex-1 overflow-auto overscroll-contain bg-muted p-2 sm:p-4">
          <div
            className="m-auto shrink-0 overflow-hidden shadow-sm"
            style={{ width: 794 * zoom, height: 1123 * zoom }}
          >
            <iframe
              ref={frame}
              title={t(resume.key)}
              srcDoc={html}
              sandbox="allow-same-origin allow-modals allow-popups allow-popups-to-escape-sandbox"
              className="origin-top-left bg-white"
              width={794}
              height={1123}
              style={{ transform: `scale(${zoom})` }}
              onLoad={(event) => {
                const doc = event.currentTarget.contentDocument;
                if (!doc?.querySelector(".page")) return;
                doc.addEventListener("keydown", (e) => {
                  if (e.key === "Escape") onClose();
                });
                setReady(true);
              }}
            />
          </div>
        </div>
      ) : (
        <p role="status" className="grid flex-1 place-items-center p-5 text-center">
          {html === null ? t("loadingResume") : t("resumeUnavailable")}
        </p>
      )}
      <div className="shrink-0 border-t border-border p-3 sm:p-4">
        {copyState === "manual" && (
          <input
            readOnly
            aria-label={t("copyResume")}
            value={url}
            onFocus={(event) => event.target.select()}
            className="mb-3 w-full rounded-lg bg-background p-3 text-sm"
          />
        )}
        <div className="grid grid-cols-2 gap-1.5 min-[400px]:flex min-[400px]:justify-center sm:justify-end sm:gap-2 [&>*]:px-2 sm:[&>*]:px-4">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={!ready}
            aria-pressed={zoomed}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? t("fitResume") : t("zoomResume")}
          </Button>
          <Button type="button" size="sm" variant="secondary" onClick={copyLink}>
            <span aria-live="polite">
              {copyState === "copied" ? t("linkCopied") : t("copyResume")}
            </span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={!ready}
            onClick={() => frame.current?.contentWindow?.print()}
          >
            {t("printResume")}
          </Button>
          <Button href={pdf} download size="sm" variant="primary">
            {t("downloadResume")}
          </Button>
        </div>
      </div>
    </>
  );
}

export default function ResumeModal({ open, onClose }: Props) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const dialogRef = useDialogFocus<HTMLDivElement>({ open, onClose });
  const [selected, setSelected] = useState<Resume | null>(null);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence onExitComplete={() => setSelected(null)}>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] bg-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-title"
            aria-describedby={selected ? undefined : "resume-description"}
            className="flex h-dvh w-full flex-col overflow-y-auto bg-background pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-foreground"
          >
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-3 py-2 sm:px-6">
              {selected && (
                <Button type="button" variant="ghost" size="sm" onClick={() => {
                  setSelected(null);
                  dialogRef.current?.querySelector("h2")?.focus();
                }}>
                  {t("back")}
                </Button>
              )}
              <div>
                <h2 id="resume-title" tabIndex={-1} className="font-display text-lg sm:text-xl">
                  {t(selected?.key ?? "resumeTitle")}
                </h2>
              </div>
              <Button type="button" variant="icon" className="size-12 shrink-0 cursor-pointer" onClick={onClose} aria-label={t("close")}>
                <X className="size-4" aria-hidden />
              </Button>
            </div>

            {selected ? (
              <ResumePreview resume={selected} onClose={onClose} />
            ) : (
              <div className="m-auto grid w-full max-w-lg gap-3 p-5 sm:p-8">
                <p id="resume-description" className="mb-3 text-balance text-center text-muted-foreground">
                  {t("resumeDescription")}
                </p>
                {resumes.map((resume) => (
                  <button
                    type="button"
                    key={resume.key}
                    onClick={() => {
                      setSelected(resume);
                      dialogRef.current?.querySelector("h2")?.focus();
                    }}
                    className="group flex cursor-pointer items-center gap-4 rounded-xl border border-border p-5 text-left transition-colors hover:bg-muted"
                  >
                    <resume.icon className="size-5 text-accent" aria-hidden />
                    <span className="flex-1">
                      <span className="block font-semibold">{t(resume.key)}</span>
                      <span className="text-xs text-muted-foreground">{t("openResume")}</span>
                    </span>
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
