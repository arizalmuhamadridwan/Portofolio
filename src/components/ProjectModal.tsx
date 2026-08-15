"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, translations } from "@/context/LocaleContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProjectData } from "@/data/projects";
import Image from "next/image";

interface ProjectModalProps {
  project: ProjectData | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) {
  const { locale, t } = useLocale();
  const prefersReduced = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      }
      if (lightboxIndex !== null && project) {
        if (e.key === "ArrowRight") {
          setLightboxIndex((prev) =>
            prev !== null ? (prev + 1) % project.images.length : 0,
          );
        }
        if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) =>
            prev !== null
              ? (prev - 1 + project.images.length) % project.images.length
              : 0,
          );
        }
      }
    },
    [lightboxIndex, onClose, project],
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  // Reset lightbox whenever the modal closes or the project changes
  useEffect(() => {
    if (!isOpen) setLightboxIndex(null);
  }, [isOpen]);

  if (!project) return null;

  const storyItems = [
    { label: t(translations.projects.problem), content: t(project.problem) },
    { label: t(translations.projects.solution), content: t(project.solution) },
    {
      label: t(translations.projects.technology),
      content: t(project.technology),
    },
    {
      label: t(translations.projects.implementation),
      content: t(project.implementation),
    },
    { label: t(translations.projects.result), content: t(project.result) },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 40, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed inset-0 sm:inset-4 md:inset-6 lg:inset-8 z-[61] overflow-y-auto sm:rounded-xl"
            style={{
              background: "var(--bg-primary)",
              border: "var(--border-width) solid var(--border-strong)",
              boxShadow: "var(--shadow-neo)",
            }}
          >
            {/* Close button — Fixed position for better UX */}
            <button
              onClick={onClose}
              className="fixed sm:absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-20 w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "var(--accent-red)",
                border: "3px solid var(--border-strong)",
                color: "#111",
                borderRadius: "var(--radius-sm)",
                boxShadow: "4px 4px 0px 0px var(--shadow-color)",
                cursor: "pointer",
              }}
              aria-label={t(translations.projects.close)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                className="sm:w-7 sm:h-7"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Main Content Container — flex-centered (more robust than margin-auto
                against any global CSS resets in the host app) */}
            <div className="w-full flex justify-center">
              <div className="w-full max-w-6xl px-6 sm:px-10 md:px-14 lg:px-20 py-10 sm:py-14 md:py-16 lg:py-20">
                {/* Top padding to account for close button */}
                <div className="h-10 sm:h-8" />

                {/* Single column: details first, gallery follows below */}
                <div className="flex flex-col">
                {/* Header Section */}
                <div className="mb-10 sm:mb-14 pb-12 sm:pb-14 md:pb-16 border-b-2 border-b-[var(--border-strong)]">
                  {/* Tags & Stack */}
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-7 flex-wrap">
                    <span
                      className="tag-pill text-xs sm:text-sm"
                      style={{
                        background: "var(--accent-cyan)",
                        color: "#111",
                        fontWeight: 900,
                      }}
                    >
                      {project.category === "web"
                        ? "Web"
                        : project.category === "ai-automation"
                          ? "AI Automation"
                          : "UI/UX Design"}
                    </span>
                    {project.stack.map((s) => (
                      <span key={s} className="tag-pill text-xs sm:text-sm">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2
                    className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 sm:mb-5 uppercase break-words"
                    style={{
                      color: "var(--text-primary)",
                      textShadow: "3px 3px 0px var(--shadow-color)",
                    }}
                  >
                    {project.title}
                  </h2>

                  {/* Subtitle */}
                  <p
                    className="text-base sm:text-lg md:text-xl font-bold mb-4"
                    style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}
                  >
                    {t(project.subtitle)}
                  </p>

                  {/* Role */}
                  <p
                    className="text-sm sm:text-base md:text-lg font-semibold mb-6 sm:mb-8"
                    style={{ color: "var(--text-tertiary)", lineHeight: 1.7 }}
                  >
                    {t(project.role)}
                  </p>

                  {/* Action Buttons */}
                  {project.liveUrl && (
                    <div className="flex gap-3 sm:gap-4 flex-wrap">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs sm:text-sm md:text-base"
                        style={{ padding: "12px 24px", fontWeight: 900 }}
                      >
                        {t(translations.projects.view_live)}
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    </div>
                  )}

                  {/* Explicit spacer — guarantees the button's shadow never
                      touches the divider below, independent of breakpoint padding */}
                  <div className="h-8 sm:h-10 md:h-12" />
                </div>

                {/* Storytelling Sections — capped width keeps line-length readable
                    even though the outer container is now wider */}
                <div className="space-y-10 sm:space-y-12 md:space-y-14 max-w-3xl">
                  {storyItems.map((item, idx) => (
                    <div key={idx} className="flex flex-col">
                      <div className="flex items-center gap-3 mb-3 sm:mb-4">
                        <span
                          className="font-mono text-lg sm:text-xl md:text-2xl font-extrabold"
                          style={{
                            color: "var(--primary-brand)",
                            minWidth: 36,
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className="font-heading text-base sm:text-lg md:text-xl font-bold uppercase tracking-wider"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.label}
                        </h3>
                      </div>
                      <p
                        className="text-sm sm:text-base md:text-lg pl-0 sm:pl-11 font-medium"
                        style={{
                          color: "var(--text-secondary)",
                          lineHeight: 1.85,
                          letterSpacing: "0.01em",
                        }}
                      >
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Screenshot Gallery — now sits below the write-up, full width */}
                {project.images.length > 0 && (
                  <div className="mt-14 sm:mt-16 md:mt-20 pt-12 sm:pt-14 md:pt-16 border-t-2 border-t-[var(--border-strong)]">
                    {/* Explicit spacer — guarantees clearance from the divider above,
                        independent of breakpoint padding */}
                    <div className="h-4 sm:h-6" />

                    <h3
                      className="section-label font-mono text-xs sm:text-sm font-bold uppercase tracking-widest inline-block"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {locale === "id" ? "📸 Galeri" : "📸 Gallery"}
                    </h3>

                    {/* Explicit spacer — guarantees the label's shadow never
                        touches the image grid below it */}
                    <div className="h-8 sm:h-10 md:h-12" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7">
                      {project.images.map((img, idx) => (
                        <div
                          key={idx}
                          className={`flex flex-col ${
                            project.images.length === 1
                              ? "sm:col-span-2 lg:col-span-3"
                              : project.images.length === 2
                                ? "lg:col-span-1"
                                : ""
                          }`}
                        >
                          <button
                            onClick={() => setLightboxIndex(idx)}
                            className="relative group overflow-hidden cursor-zoom-in transition-all duration-300 neo-card w-full"
                            style={{
                              padding: "8px",
                              display: "block",
                            }}
                          >
                            <div
                              className="relative w-full"
                              style={{
                                aspectRatio: "16/10",
                                background: "#111",
                                borderRadius: "var(--radius-sm)",
                                overflow: "hidden",
                              }}
                            >
                              <Image
                                src={img.src}
                                alt={t(img.alt)}
                                fill
                                className="object-contain group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                loading="lazy"
                              />
                            </div>
                          </button>
                          {img.caption && (
                            <div
                              className="mt-3 p-3 sm:p-4 neo-card"
                              style={{ background: "var(--bg-elevated)" }}
                            >
                              <p
                                className="text-xs sm:text-sm font-semibold"
                                style={{
                                  color: "var(--text-secondary)",
                                  lineHeight: 1.6,
                                }}
                              >
                                {t(img.caption)}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              </div>
            </div>
          </motion.div>

          {/* Lightbox — Full screen image viewer */}
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 sm:p-6 md:p-8"
                onClick={() => setLightboxIndex(null)}
              >
                {/* Close button */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-4 sm:top-8 right-4 sm:right-8 w-11 sm:w-14 h-11 sm:h-14 rounded-lg flex items-center justify-center text-white transition-all hover:scale-110"
                  style={{
                    background: "var(--accent-red)",
                    border: "2px solid white",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                {/* Navigation arrows */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(
                          (lightboxIndex - 1 + project.images.length) %
                            project.images.length,
                        );
                      }}
                      className="absolute left-2 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 w-10 sm:w-14 h-10 sm:h-14 rounded-lg flex items-center justify-center text-white transition-all hover:scale-110"
                      style={{
                        background: "rgba(255,255,255,0.15)",
                        border: "2px solid rgba(255,255,255,0.3)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(
                          (lightboxIndex + 1) % project.images.length,
                        );
                      }}
                      className="absolute right-2 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-10 sm:w-14 h-10 sm:h-14 rounded-lg flex items-center justify-center text-white transition-all hover:scale-110"
                      style={{
                        background: "rgba(255,255,255,0.15)",
                        border: "2px solid rgba(255,255,255,0.3)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Main image */}
                <div
                  className="flex flex-col items-center justify-center gap-4 max-w-[95vw] max-h-[90vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="relative w-full h-full flex items-center justify-center rounded-lg overflow-hidden"
                    style={{ maxHeight: "75vh" }}
                  >
                    <Image
                      src={project.images[lightboxIndex].src}
                      alt={t(project.images[lightboxIndex].alt)}
                      width={1400}
                      height={900}
                      className="object-contain max-h-[75vh] w-auto"
                      quality={95}
                      priority
                    />
                  </div>

                  {/* Caption */}
                  <div className="text-center max-w-2xl px-4">
                    {project.images[lightboxIndex].caption && (
                      <p className="text-white/80 text-sm sm:text-base font-medium mb-2">
                        {t(project.images[lightboxIndex].caption)}
                      </p>
                    )}
                    <p className="text-white/40 text-xs sm:text-sm font-mono">
                      {lightboxIndex + 1} / {project.images.length}
                    </p>
                  </div>
                </div>

                {/* Thumbnail strip */}
                {project.images.length > 1 && (
                  <div
                    className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 sm:gap-4 max-w-[90vw] overflow-x-auto px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg"
                    style={{
                      background: "rgba(0,0,0,0.5)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {project.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(idx);
                        }}
                        className="flex-shrink-0 rounded-md overflow-hidden transition-all duration-200 hover:scale-110"
                        style={{
                          width: 48,
                          height: 34,
                          border:
                            idx === lightboxIndex
                              ? "3px solid var(--accent-yellow)"
                              : "2px solid rgba(255,255,255,0.2)",
                          opacity: idx === lightboxIndex ? 1 : 0.6,
                          cursor: "pointer",
                        }}
                      >
                        <Image
                          src={img.src}
                          alt=""
                          width={48}
                          height={34}
                          className="object-cover w-full h-full"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
