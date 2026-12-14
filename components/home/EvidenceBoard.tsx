"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Maximize2, X } from "lucide-react";
import styles from "@/app/portfolio.module.css";

export function BoardPhoto({
  image,
  alt,
  caption,
  href,
  linkLabel,
}: {
  image: StaticImageData;
  alt: string;
  caption: string;
  href: string;
  linkLabel: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure className={styles.exhibit}>
      <button type="button" className={styles.photoTrigger} onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${caption}`}>
        <span className={styles.pin} data-thread-pin aria-hidden="true" />
        <Image src={image} alt={alt} unoptimized />
        <span className={styles.enlarge} aria-hidden="true"><Maximize2 size={18} /></span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dialog} className={styles.lightbox} aria-label={caption} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className={styles.lightboxBody}>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photo">
            <X size={23} aria-hidden="true" />
          </button>
          <Image src={image} alt={alt} unoptimized loading="lazy" />
          <div className={styles.lightboxCaption}>
            <p>{caption}</p>
            <Link href={href} onClick={() => dialog.current?.close()} className={styles.textAction}>
              {linkLabel} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </figure>
  );
}

export function CaseIndex({ studies }: { studies: { id: string; name: string }[] }) {
  return (
    <nav className={styles.caseIndex} aria-label="Jump to a case file" data-case-index>
      {studies.map(({ id, name }) => (
        <a key={id} href={`#${id}`} data-case-link={id}>{name}</a>
      ))}
    </nav>
  );
}

export function DeskLamp({ boardId }: { boardId: string }) {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = document.getElementById(boardId);
    const lamp = light.current;
    if (!board || !lamp) return;
    const trackingAllowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let pointer: PointerEvent | null = null;

    const updateLight = () => {
      frame = 0;
      if (!pointer) return;
      const bounds = board.getBoundingClientRect();
      lamp.style.transform = `translate3d(${pointer.clientX - bounds.left}px, ${pointer.clientY - bounds.top}px, 0)`;
    };

    const hideLight = () => {
      pointer = null;
      lamp.removeAttribute("data-lit");
    };

    const handleMove = (event: PointerEvent) => {
      if (!trackingAllowed.matches || event.pointerType === "touch") return;
      pointer = event;
      lamp.setAttribute("data-lit", "");
      if (!frame) frame = window.requestAnimationFrame(updateLight);
    };

    board.addEventListener("pointermove", handleMove, { passive: true });
    board.addEventListener("pointerleave", hideLight);
    window.addEventListener("scroll", hideLight, { passive: true });
    trackingAllowed.addEventListener("change", hideLight);

    return () => {
      window.cancelAnimationFrame(frame);
      board.removeEventListener("pointermove", handleMove);
      board.removeEventListener("pointerleave", hideLight);
      window.removeEventListener("scroll", hideLight);
      trackingAllowed.removeEventListener("change", hideLight);
    };
  }, [boardId]);

  return (
    <div className={styles.deskLighting} aria-hidden="true">
      <span className={styles.lampSweep} />
      <div ref={light} className={styles.cursorLight} />
    </div>
  );
}

export function BoardThread({ boardId }: { boardId: string }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = document.getElementById(boardId);
    const threads = layer.current;
    if (!board || !threads) return;
    const work = board.querySelector<HTMLElement>("#work");
    const index = board.querySelector<HTMLElement>("[data-case-index]");
    if (!work || !index) return;

    const pins = Array.from(board.querySelectorAll<HTMLElement>("[data-thread-pin]"));
    const cases = Array.from(work.querySelectorAll<HTMLElement>("[data-board-case]"));
    const caseLinks = Array.from(index.querySelectorAll<HTMLAnchorElement>("[data-case-link]"));
    const segments = pins.slice(1).map(() => {
      const thread = document.createElement("span");
      thread.className = styles.thread;
      threads.append(thread);
      return thread;
    });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let needsMeasure = true;
    let boardTop = 0;
    let workBottom = 0;
    let indexHeight = 0;
    let caseTops: number[] = [];
    let spans: { first: number; distance: number }[] = [];
    let current = -1;

    const measure = () => {
      const boardRect = board.getBoundingClientRect();
      boardTop = boardRect.top + window.scrollY;
      workBottom = work.getBoundingClientRect().bottom + window.scrollY;
      indexHeight = index.offsetHeight;
      caseTops = cases.map((file) => file.getBoundingClientRect().top + window.scrollY);

      const points = pins.map((pin) => {
        const rect = pin.getBoundingClientRect();
        return { x: rect.left + rect.width / 2 - boardRect.left, y: rect.top + rect.height / 2 - boardRect.top };
      });

      spans = segments.map((segment, i) => {
        const start = points[i];
        const end = points[i + 1];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        segment.style.width = `${Math.hypot(dx, dy)}px`;
        segment.style.transform = `translate(${start.x}px, ${start.y}px) rotate(${Math.atan2(dy, dx)}rad)`;
        return { first: Math.min(start.y, end.y), distance: Math.max(90, Math.abs(dy)) };
      });
      needsMeasure = false;
    };

    const draw = () => {
      frame = 0;
      if (needsMeasure) measure();

      const reach = window.scrollY + window.innerHeight * 0.72 - boardTop;
      segments.forEach((segment, i) => {
        const { first, distance } = spans[i];
        const progress = reduceMotion.matches ? 1 : Math.max(0, Math.min(1, (reach - first) / distance));
        segment.style.setProperty("--thread-progress", String(progress));
        segment.toggleAttribute("data-tracing", progress > 0 && progress < 1);
      });

      const readingLine = window.scrollY + Math.max(96 + indexHeight, window.innerHeight * 0.42);
      let next = -1;
      if (readingLine < workBottom) {
        caseTops.forEach((top, i) => {
          if (top <= readingLine) next = i;
        });
      }
      if (next === current) return;

      cases[current]?.removeAttribute("data-active");
      caseLinks[current]?.removeAttribute("aria-current");
      cases[next]?.setAttribute("data-active", "");
      caseLinks[next]?.setAttribute("aria-current", "location");
      current = next;
    };

    const queueDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const queueMeasure = () => {
      needsMeasure = true;
      queueDraw();
    };
    const observer = new ResizeObserver(queueMeasure);
    observer.observe(board);
    observer.observe(work);
    observer.observe(index);
    cases.forEach((file) => observer.observe(file));
    pins.forEach((pin) => {
      if (pin.parentElement) observer.observe(pin.parentElement);
    });
    window.addEventListener("scroll", queueDraw, { passive: true });
    window.addEventListener("resize", queueMeasure);
    reduceMotion.addEventListener("change", queueDraw);
    draw();

    return () => {
      observer.disconnect();
      threads.replaceChildren();
      cases[current]?.removeAttribute("data-active");
      caseLinks[current]?.removeAttribute("aria-current");
      window.removeEventListener("scroll", queueDraw);
      window.removeEventListener("resize", queueMeasure);
      reduceMotion.removeEventListener("change", queueDraw);
      window.cancelAnimationFrame(frame);
    };
  }, [boardId]);

  return <div ref={layer} className={styles.threadLayer} aria-hidden="true" />;
}
