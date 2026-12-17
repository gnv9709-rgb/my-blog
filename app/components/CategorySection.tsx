'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Video } from '../types';
import { thumbSrc } from '../lib/thumb';
import ToolLogo from './ToolLogo';
import TiltCard from './three-d/TiltCard';
import ScrollRow from './ScrollRow';

// Map the Korean tool names used in video data → ToolLogo brand keys.
const TOOL_ALIAS: Record<string, string> = {
  '프리미어 프로': 'Premiere Pro',
  '프리미어프로': 'Premiere Pro',
  '애프터 이펙트': 'After Effects',
  '애프터이펙트': 'After Effects',
  '포토샵': 'Photoshop',
  '미드저니': 'Midjourney',
  '힉스필드 나노바나나': '나노바나나',
  'chat GPT': 'ChatGPT',
  'chatGPT': 'ChatGPT',
  'ChatGPT': 'ChatGPT',
};

interface CategorySectionProps {
  category: string;
  videos: Video[];
  index: number;
}

function getPlatformLabel(url: string): string {
  if (url.includes('instagram.com')) return 'Instagram';
  if (url.includes('naver.com')) return 'Naver';
  return 'External';
}

// English display titles for category headings (typography refs: bold Latin
// wordmarks with a fill/outline mix). Korean stays in the eyebrow + nav.
const CATEGORY_EN: Record<string, string> = {
  'Sports': 'SPORTS',
  'Vlog': 'VLOG',
  '인터뷰 촬영': 'INTERVIEW',
  '메디컬 숏폼': 'MEDICAL SHORT-FORM',
  '예능': 'ENTERTAINMENT',
  'AI': 'AI FILM',
  '스케치 코미디': 'SKETCH COMEDY',
  '바이럴 숏폼': 'VIRAL SHORT-FORM',
  '현장 스케치': 'ON-SITE SKETCH',
  '모션그래픽': 'MOTION GRAPHICS',
  '라이브 방송': 'SOOP LIVE BROADCAST',
};

// Korean heading labels for sections whose display name differs from the filter
// key (the key stays stable so category filtering and nav keep working).
const CATEGORY_LABEL: Record<string, string> = {
  '라이브 방송': 'SOOP 라이브 방송',
};

/** Split a display title: first word solid cream, the rest outlined.
 *  The outlined part paints stroke UNDER an opaque fill (paint-order) so
 *  overlapping glyph contours don't show internal stroke seams. */
function DisplayTitle({ title, fill }: { title: string; fill: string }) {
  const [first, ...rest] = title.split(' ');
  return (
    <>
      {first}
      {rest.length > 0 && (
        <>
          {' '}
          <span
            style={{
              color: fill,
              WebkitTextStroke: '2.5px rgba(240,213,160,0.75)',
              paintOrder: 'stroke fill',
            }}
          >
            {rest.join(' ')}
          </span>
        </>
      )}
    </>
  );
}

/** Cover image that degrades to a neutral placeholder if the file is missing (e.g. not uploaded yet). */
function SafeThumb({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="absolute inset-0" style={{ background: 'var(--surface-hover)' }} />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  );
}

/** Inline detail panel — thumbnail/player + credits shown in place (no navigation). */
// Compact meta label — minimal tracking so Korean stays readable (no "기 여 도" spacing).
const metaLabel = {
  fontSize: '0.6875rem',
  letterSpacing: '0.06em',
  color: 'var(--muted)',
  fontWeight: 600,
  marginBottom: '0.7rem',
};

function DetailPanel({ video }: { video: Video }) {
  const thumb = thumbSrc(video, 'max');

  return (
    <div
      style={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'clamp(1.5rem, 4vw, 3rem)',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '14px',
        padding: 'clamp(1.25rem, 3vw, 2.25rem)',
        marginTop: '0.5rem',
      }}
    >
      {/* Media */}
      <div>
        {video.youtubeId ? (
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: video.vertical ? '300px' : '100%',
              margin: video.vertical ? '0 auto' : undefined,
              paddingBottom: video.vertical ? undefined : '56.25%',
              aspectRatio: video.vertical ? '9 / 16' : undefined,
              borderRadius: '10px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        ) : (
          <div style={{ maxWidth: video.vertical ? '300px' : '460px', margin: '0 auto', textAlign: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: video.vertical ? '9 / 16' : '16 / 9',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: '#000',
              }}
            >
              {video.videoFile ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={thumb ?? undefined}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                >
                  <source src={video.videoFile} type="video/mp4" />
                </video>
              ) : (
                thumb && <SafeThumb src={thumb} alt={video.title} sizes="460px" />
              )}
            </div>
            {video.externalUrl && (
              <a
                href={video.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-[11px] tracking-[0.2em] uppercase px-6 py-3 transition-colors duration-200"
                style={{ border: '1px solid var(--accent)', color: 'var(--accent-bright)', borderRadius: '4px' }}
              >
                {getPlatformLabel(video.externalUrl)}에서 보기
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Credits */}
      <div>
        {video.client && (
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.75rem',
              flexWrap: 'wrap',
              marginBottom: 'clamp(1.5rem, 2.5vw, 2rem)',
              paddingBottom: 'clamp(1rem, 2vw, 1.25rem)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <span style={{ fontSize: 'clamp(1.0625rem, 1.6vw, 1.3rem)', fontWeight: 700, color: 'var(--foreground)', letterSpacing: '-0.01em' }}>
              {video.client}
            </span>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
          {video.details?.filter((d) => d.value.trim()).map((d) => {
            const isTools = d.label.includes('툴');
            return (
              <div key={d.label}>
                <p style={metaLabel}>{d.label}</p>
                {isTools ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(0.75rem, 1.5vw, 1.15rem)' }}>
                    {d.value.split(/[,·]/).map((t) => t.trim()).filter(Boolean).map((tool) => (
                      <ToolLogo key={tool} name={TOOL_ALIAS[tool] ?? tool} size={46} />
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '1rem', lineHeight: 1.75, color: 'var(--foreground)', opacity: 0.92 }}>
                    {d.value}
                  </p>
                )}
              </div>
            );
          })}

          {video.equipment && Object.keys(video.equipment).length > 0 && (
            <div style={{ paddingTop: 'clamp(0.75rem, 1.5vw, 1.25rem)', borderTop: '1px solid var(--border)' }}>
              <p style={metaLabel}>사용 장비</p>
              <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 'clamp(1rem, 2vw, 1.5rem)' }}>
                {(Object.entries(video.equipment) as [string, string[]][]).map(([key, items]) => (
                  <div key={key}>
                    <dt style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-bright)', marginBottom: '0.4rem', letterSpacing: '0.02em' }}>
                      {key}
                    </dt>
                    <dd style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--foreground)', opacity: 0.82 }}>
                      {items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CategorySection({ category, videos, index }: CategorySectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const indexStr = String(index + 1).padStart(2, '0');

  return (
    <section
      id={`category-${index}`}
      aria-labelledby={`cat-heading-${index}`}
      className="snap-sec"
      style={{
        scrollMarginTop: '64px',
        borderTop: '1px solid var(--border)',
        background: index % 2 === 1 ? 'var(--surface)' : 'transparent',
      }}
    >
      {/* Heading — left-aligned Latin wordmark, Korean in the eyebrow */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: 'var(--space-section) clamp(1.5rem, 4vw, 4rem) clamp(1.25rem, 2.5vw, 2rem)',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 'clamp(1rem, 3vw, 3rem)',
            top: '0.2em',
            fontFamily: 'var(--font-anton), system-ui, sans-serif',
            fontSize: 'clamp(5rem, 15vw, 15rem)',
            lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(243,234,217,0.09)',
            pointerEvents: 'none',
            userSelect: 'none',
            letterSpacing: '-0.02em',
            zIndex: 0,
          }}
        >
          {indexStr}
        </span>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <p
            style={{
              fontSize: 'var(--text-label, 0.625rem)',
              letterSpacing: '0.5em',
              textTransform: 'uppercase',
              color: 'var(--accent-bright)',
              fontFamily: 'var(--font-geist-mono, monospace)',
              marginBottom: 'clamp(0.75rem, 1.5vw, 1.25rem)',
            }}
          >
            {indexStr} — {CATEGORY_LABEL[category] ?? category}{' '}
            <span style={{ color: 'var(--accent-bright)' }}>★</span>
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <h2
              id={`cat-heading-${index}`}
              style={{
                fontFamily: 'var(--font-pretendard)',
                fontSize: 'clamp(2.2rem, 6vw, 5.5rem)',
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: '-0.015em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
              }}
            >
              <DisplayTitle
                title={CATEGORY_EN[category] ?? category}
                fill={index % 2 === 1 ? 'var(--surface)' : 'var(--background)'}
              />
            </h2>
            <span
              style={{
                fontFamily: 'var(--font-geist-mono, monospace)',
                fontSize: 'var(--text-label, 0.625rem)',
                letterSpacing: '0.3em',
                color: 'var(--muted)',
              }}
            >
              ×{videos.length}
            </span>
          </div>
        </div>
      </div>

      {/* Violet separator */}
      <div style={{ height: '2px', background: 'linear-gradient(90deg, var(--accent) 0%, transparent 100%)', margin: '0 clamp(1.5rem, 4vw, 4rem)', opacity: 0.85 }} />

      {/* Gallery — landscape and vertical videos get their own rows so a row never
          mixes 16:9 and 9:16 cards (which left tall gaps under landscape cards). */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(2rem, 4vw, 3.5rem)',
          padding: 'clamp(1.75rem, 3.5vw, 3rem) clamp(1.5rem, 4vw, 4rem) var(--space-section)',
        }}
      >
        {groupByOrientation(videos).map((group) => {
          const isScroll = group.videos.length > SCROLL_THRESHOLD;
          const cards = group.videos.map((video, vi) => (
            <VideoCard
              key={video.id}
              video={video}
              revealIndex={vi}
              width={isScroll ? group.scrollCardWidth : group.cardWidth}
              inlinePanel={!isScroll}
              isOpen={openId === video.id}
              onToggle={() => setOpenId(openId === video.id ? null : video.id)}
            />
          ));
          if (!isScroll) {
            return (
              <div key={group.key} style={galleryRowStyle}>
                {cards}
              </div>
            );
          }
          // Scroll rows can't host the full-width inline panel inside the
          // track, so the open card's details render directly beneath it.
          const openVideo = group.videos.find((v) => v.id === openId);
          return (
            <div key={group.key}>
              <ScrollRow label={`${CATEGORY_LABEL[category] ?? category} 영상 목록`} count={group.videos.length}>
                {cards}
              </ScrollRow>
              {openVideo && <DetailPanel video={openVideo} />}
            </div>
          );
        })}
      </div>
    </section>
  );
}

const galleryRowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: 'clamp(1rem, 2vw, 1.75rem)',
  alignItems: 'flex-start',
};

const CARD_WIDTH = 'min(100%, 300px)';
/** Rows with more cards than this become a horizontal scroll track. */
const SCROLL_THRESHOLD = 4;
/** In a scroll track, cards leave a sliver of the next card visible on mobile. */
const SCROLL_CARD_WIDTH = 'min(72vw, 300px)';
/** Vertical (9:16) cards run 30% narrower so shorts don't tower over 16:9 work. */
const VERTICAL_CARD_WIDTH = 'min(100%, 210px)';
const VERTICAL_SCROLL_CARD_WIDTH = 'min(50vw, 210px)';

interface VideoGroup {
  key: 'landscape' | 'vertical';
  videos: Video[];
  cardWidth: string;
  scrollCardWidth: string;
}

/** Landscape row first, vertical row second; empty groups are dropped. */
function groupByOrientation(videos: Video[]): VideoGroup[] {
  const landscape = videos.filter((v) => !v.vertical);
  const vertical = videos.filter((v) => v.vertical);
  const groups: VideoGroup[] = [
    { key: 'landscape', videos: landscape, cardWidth: CARD_WIDTH, scrollCardWidth: SCROLL_CARD_WIDTH },
    {
      key: 'vertical',
      videos: vertical,
      cardWidth: VERTICAL_CARD_WIDTH,
      scrollCardWidth: VERTICAL_SCROLL_CARD_WIDTH,
    },
  ];
  return groups.filter((g) => g.videos.length > 0);
}

interface VideoCardProps {
  video: Video;
  revealIndex: number;
  width: string;
  /** Render the detail panel inside the wrapped row (false in scroll tracks). */
  inlinePanel: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

function VideoCard({ video, revealIndex: vi, width, inlinePanel, isOpen, onToggle }: VideoCardProps) {
  const thumb = thumbSrc(video);
  const platform = video.youtubeId == null && video.externalUrl ? getPlatformLabel(video.externalUrl) : null;
  return (
    <div style={{ display: 'contents' }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group"
        data-reveal
        data-card
        style={{
          display: 'block',
          width,
          flexShrink: 0,
          textAlign: 'left',
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          '--reveal-delay': `${(vi % 4) * 90}ms`,
        } as React.CSSProperties}
      >
        {/* Thumbnail (uniform) — pointer-tracking 3D tilt */}
        <TiltCard max={9} pop={16}>
        <div
          className="relative overflow-hidden slider-card"
          style={{
            borderRadius: '10px',
            border: isOpen ? '2px solid var(--accent)' : '1px solid var(--border)',
            background: 'var(--surface-hover)',
          }}
        >
          <div className="relative w-full" style={{ paddingBottom: video.vertical ? '177.78%' : '56.25%' }}>
            {thumb ? (
              <SafeThumb
                src={thumb}
                alt={video.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
              />
            ) : (
              <div className="absolute inset-0" style={{ background: 'var(--surface-hover)' }} />
            )}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
              style={{ background: 'rgba(8,6,12,0.5)', opacity: isOpen ? 1 : 0 }}
            >
              <span
                className="flex items-center justify-center w-11 h-11 rounded-full"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" style={{ transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 250ms' }}>
                  <path d="M11 5h2v14h-2z M5 11h14v2H5z" />
                </svg>
              </span>
            </div>
            {platform && (
              <span
                className="absolute top-2.5 right-2.5 text-[9px] tracking-widest uppercase px-2 py-1"
                style={{ background: 'rgba(19,16,22,0.78)', color: 'var(--cream)', borderRadius: '3px', backdropFilter: 'blur(6px)' }}
              >
                {platform}
              </span>
            )}
          </div>
        </div>
        </TiltCard>

        {/* Title (real YouTube title) */}
        <div className="mt-2.5">
          <div className="min-w-0">
            <h3
              className="text-sm font-medium leading-snug transition-colors duration-200 group-hover:text-[var(--accent-bright)]"
              style={{
                color: isOpen ? 'var(--accent-bright)' : 'var(--foreground)',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {video.title}
            </h3>
            {video.client && (
              <p className="text-xs mt-1 tracking-wide truncate" style={{ color: 'var(--muted)' }}>
                {video.client}
              </p>
            )}
          </div>
        </div>
      </button>

      {isOpen && inlinePanel && <DetailPanel video={video} />}
    </div>
  );
}
