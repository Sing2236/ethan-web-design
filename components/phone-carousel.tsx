'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

export type ShowcaseItem = {
  name: string;
  tag: string;
  href: string;
  external?: boolean;
  image?: string;
};

function SlideBody({ item }: { item: ShowcaseItem }) {
  return (
    <>
      <div className="phone">
        <div className="phone-screen">
          {item.image ? (
            <Image
              src={item.image}
              alt={`${item.name} website on mobile`}
              fill
              sizes="(max-width: 620px) 64vw, 300px"
              draggable={false}
            />
          ) : (
            <div className="phone-cta-screen">
              <span className="phone-cta-eyebrow">YOUR BUSINESS</span>
              <strong>
                Your site.
                <br />
                Right here.
              </strong>
              <p>
                Custom design, mobile-first, and one month of support included
                free.
              </p>
              <span className="phone-cta-pill">Book a free call</span>
            </div>
          )}
        </div>
      </div>
      <div className="phone-caption">
        <div>
          <small>{item.tag}</small>
          <b>{item.name}</b>
        </div>
        {item.image ? (
          item.external ? (
            <ExternalLink aria-hidden="true" />
          ) : (
            <ArrowUpRight aria-hidden="true" />
          )
        ) : (
          <Sparkles aria-hidden="true" />
        )}
      </div>
    </>
  );
}

function nearestSlide(track: HTMLDivElement) {
  const trackRect = track.getBoundingClientRect();
  const center = trackRect.left + trackRect.width / 2;
  let index = 0;
  let distance = Number.POSITIVE_INFINITY;
  let left = track.scrollLeft;

  Array.from(track.children).forEach((child, i) => {
    const el = child as HTMLElement;
    const rect = el.getBoundingClientRect();
    const nextDistance = Math.abs(rect.left + rect.width / 2 - center);
    if (nextDistance < distance) {
      distance = nextDistance;
      index = i;
      left =
        track.scrollLeft +
        (rect.left - trackRect.left) -
        (trackRect.width - rect.width) / 2;
    }
  });

  return { index, distance, left };
}

export function PhoneCarousel({ items }: { items: ShowcaseItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<number | null>(null);
  const glideFrame = useRef<number | null>(null);
  const programmaticUntil = useRef(0);
  const touching = useRef(false);
  const [active, setActive] = useState(2);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
    suppressClickUntil: 0,
  });

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setActive(nearestSlide(track).index);
  }, []);

  const glideTo = useCallback(
    (left: number) => {
      const track = trackRef.current;
      if (!track) return;
      if (glideFrame.current) cancelAnimationFrame(glideFrame.current);

      const start = track.scrollLeft;
      const delta = left - start;
      if (Math.abs(delta) < 1) return;

      const duration = Math.min(540, Math.max(280, Math.abs(delta) * 1.15));
      const startTime = performance.now();
      programmaticUntil.current = Date.now() + duration + 120;

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - (1 - progress) ** 3;
        track.scrollLeft = start + delta * eased;
        if (progress < 1) {
          glideFrame.current = requestAnimationFrame(step);
        } else {
          glideFrame.current = null;
          setActive(nearestSlide(track).index);
        }
      };

      glideFrame.current = requestAnimationFrame(step);
    },
    [],
  );

  const settle = useCallback(() => {
    const track = trackRef.current;
    if (!track || drag.current.active) return;
    const { left, distance } = nearestSlide(track);
    if (distance <= 1.5) return;
    // Glide to the nearest phone instead of letting a snap jerk it into place.
    glideTo(left);
  }, [glideTo]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Start on the middle phone so a preview peeks in on both sides.
    const start = Math.min(2, items.length - 1);
    const target = track.children[start] as HTMLElement | undefined;
    if (target) {
      const trackRect = track.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      track.scrollLeft =
        track.scrollLeft +
        (targetRect.left - trackRect.left) -
        (trackRect.width - targetRect.width) / 2;
    }

    function handleScroll() {
      sync();
      if (drag.current.active || touching.current || Date.now() < programmaticUntil.current) {
        return;
      }
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(settle, 140);
    }

    sync();
    track.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      track.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', sync);
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
      if (glideFrame.current) cancelAnimationFrame(glideFrame.current);
    };
  }, [items.length, settle, sync]);

  function go(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.min(items.length - 1, Math.max(0, active + direction));
    const target = track.children[next] as HTMLElement | undefined;
    if (!target) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const left =
      track.scrollLeft +
      (targetRect.left - trackRect.left) -
      (trackRect.width - targetRect.width) / 2;
    glideTo(left);
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    if (settleTimer.current) {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
    if (glideFrame.current) {
      cancelAnimationFrame(glideFrame.current);
      glideFrame.current = null;
    }
    programmaticUntil.current = 0;
    drag.current = {
      ...drag.current,
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: track.scrollLeft,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = event.clientX - drag.current.startX;
    if (!drag.current.moved) {
      if (Math.abs(delta) < 6) return;
      drag.current.moved = true;
      setDragging(true);
      track.setPointerCapture(event.pointerId);
    }
    track.scrollLeft = drag.current.startLeft - delta;
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const moved = drag.current.moved;
    drag.current.active = false;
    setDragging(false);
    const track = trackRef.current;
    if (track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    if (moved) {
      drag.current.suppressClickUntil = Date.now() + 180;
      window.requestAnimationFrame(() => settle());
    }
  }

  function handleClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (Date.now() < drag.current.suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function beginTouch() {
    touching.current = true;
    if (settleTimer.current) {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
    if (glideFrame.current) {
      cancelAnimationFrame(glideFrame.current);
      glideFrame.current = null;
    }
    programmaticUntil.current = 0;
  }

  function endTouch() {
    touching.current = false;
    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, 170);
  }

  return (
    <div className="showcase">
      <div
        className={`phone-track${dragging ? ' is-dragging' : ''}`}
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={beginTouch}
        onTouchEnd={endTouch}
        onTouchCancel={endTouch}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {items.map((item, index) => {
          const className = `phone-slide${index === active ? ' is-active' : ''}`;
          const body = <SlideBody item={item} />;

          return item.external ? (
            <a
              className={className}
              href={item.href}
              key={item.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} — opens in a new tab`}
              draggable={false}
            >
              {body}
            </a>
          ) : (
            <Link
              className={className}
              href={item.href}
              key={item.name}
              aria-label={item.name}
              draggable={false}
            >
              {body}
            </Link>
          );
        })}
      </div>

      <div className="showcase-controls">
        <button
          type="button"
          className="showcase-btn"
          onClick={() => go(-1)}
          disabled={active === 0}
          aria-label="Previous website"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <span className="showcase-count">
          <b>{String(active + 1).padStart(2, '0')}</b> / {String(items.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="showcase-btn"
          onClick={() => go(1)}
          disabled={active === items.length - 1}
          aria-label="Next website"
        >
          <ArrowRight aria-hidden="true" />
        </button>
        <span className="showcase-hint">Drag or use the arrows</span>
      </div>
    </div>
  );
}
