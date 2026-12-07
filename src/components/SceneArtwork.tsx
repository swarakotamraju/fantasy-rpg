import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { SceneIllustration } from '../types/game';

interface SceneArtworkProps {
  illustration: SceneIllustration;
  isUrgent?: boolean;
}

function SvgChapterPlate({
  variant,
}: {
  variant: 'rainforest' | 'apothecary' | 'moonlight' | 'waterfall' | 'duel';
}) {
  if (variant === 'rainforest') {
    return (
      <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="rf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E352B" />
            <stop offset="55%" stopColor="#2F4F3E" />
            <stop offset="100%" stopColor="#16241D" />
          </linearGradient>
          <linearGradient id="rf-mist" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6D8B8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E6D8B8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#rf-sky)" />
        <polygon points="80,0 240,0 320,360 150,360" fill="url(#rf-mist)" />
        <path d="M0 300 Q120 250 250 290 T480 270 L480 360 L0 360 Z" fill="#101B16" />
        <path d="M40 360 L54 40 L78 40 L92 360 Z" fill="#0D1612" />
        <path d="M365 360 L382 20 L414 20 L428 360 Z" fill="#0D1612" />
        <path d="M210 360 Q218 220 202 120 Q235 160 232 360 Z" fill="#14231C" />
        <path
          d="M90 120 Q160 165 240 135 Q310 110 370 145"
          fill="none"
          stroke="#4F735B"
          strokeWidth="3"
          opacity="0.65"
        />
        <ellipse cx="305" cy="238" rx="44" ry="12" fill="#0B130F" opacity="0.7" />
        <circle cx="294" cy="212" r="3" fill="#E8B84B" />
        <circle cx="312" cy="210" r="3" fill="#E8B84B" />
      </svg>
    );
  }

  if (variant === 'apothecary') {
    return (
      <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ap-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26211D" />
            <stop offset="100%" stopColor="#14110E" />
          </linearGradient>
          <radialGradient id="ap-hearth" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#E69D38" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#E69D38" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="360" fill="url(#ap-bg)" />
        <rect width="480" height="360" fill="url(#ap-hearth)" />
        <rect x="75" y="135" width="330" height="175" fill="#231B15" stroke="#594636" strokeWidth="2" />
        <polygon points="52,140 240,56 428,140" fill="#2F3B2B" stroke="#594636" strokeWidth="2" />
        <rect x="208" y="196" width="64" height="114" fill="#18120E" stroke="#7A6048" strokeWidth="2" />
        <rect x="115" y="182" width="54" height="48" fill="#E8A444" opacity="0.82" stroke="#594636" strokeWidth="3" />
        <line x1="142" y1="182" x2="142" y2="230" stroke="#3B2D22" strokeWidth="2.5" />
        <line x1="115" y1="206" x2="169" y2="206" stroke="#3B2D22" strokeWidth="2.5" />
        <rect x="311" y="182" width="54" height="48" fill="#E8A444" opacity="0.72" stroke="#594636" strokeWidth="3" />
        <line x1="338" y1="182" x2="338" y2="230" stroke="#3B2D22" strokeWidth="2.5" />
        <line x1="311" y1="206" x2="365" y2="206" stroke="#3B2D22" strokeWidth="2.5" />
        <rect x="305" y="68" width="28" height="48" fill="#3B2D22" />
        <path d="M319 64 Q332 40 315 20" fill="none" stroke="#B7A99A" strokeWidth="4" opacity="0.35" />
      </svg>
    );
  }

  if (variant === 'moonlight') {
    return (
      <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="mn-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F1724" />
            <stop offset="65%" stopColor="#1E2B3E" />
            <stop offset="100%" stopColor="#121821" />
          </linearGradient>
          <radialGradient id="mn-glow" cx="70%" cy="28%" r="45%">
            <stop offset="0%" stopColor="#EAE4D3" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#EAE4D3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="360" fill="url(#mn-sky)" />
        <rect width="480" height="360" fill="url(#mn-glow)" />
        <circle cx="338" cy="96" r="36" fill="#F2EDE2" opacity="0.92" />
        <circle cx="110" cy="68" r="1.5" fill="#F2EDE2" opacity="0.8" />
        <circle cx="190" cy="48" r="1.5" fill="#F2EDE2" opacity="0.6" />
        <circle cx="245" cy="88" r="1.5" fill="#F2EDE2" opacity="0.7" />
        <circle cx="425" cy="54" r="1.5" fill="#F2EDE2" opacity="0.65" />
        <path d="M0 280 Q130 238 260 272 T480 250 L480 360 L0 360 Z" fill="#0B1018" />
        <path d="M52 360 L66 135 L82 135 L96 360 Z" fill="#080C12" />
        <path d="M135 360 L145 170 L158 170 L170 360 Z" fill="#080C12" />
        <path d="M398 360 L414 148 L432 148 L448 360 Z" fill="#080C12" />
      </svg>
    );
  }

  if (variant === 'waterfall') {
    return (
      <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="wf-rock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D262B" />
            <stop offset="100%" stopColor="#0E1418" />
          </linearGradient>
          <linearGradient id="wf-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7E6EA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#89A8B2" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#wf-rock)" />
        <path d="M0 0 L170 0 L155 360 L0 360 Z" fill="#13191D" />
        <path d="M310 0 L480 0 L480 360 L330 360 Z" fill="#13191D" />
        <ellipse cx="240" cy="245" rx="76" ry="95" fill="#080C0E" stroke="#36464F" strokeWidth="2" />
        <rect x="178" y="0" width="28" height="310" fill="url(#wf-water)" />
        <rect x="218" y="0" width="44" height="320" fill="url(#wf-water)" opacity="0.72" />
        <rect x="274" y="0" width="24" height="310" fill="url(#wf-water)" />
        <ellipse cx="240" cy="326" rx="145" ry="26" fill="#9BB8C2" opacity="0.25" />
      </svg>
    );
  }

  // duel
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dl-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#261918" />
          <stop offset="100%" stopColor="#120E0D" />
        </linearGradient>
        <radialGradient id="dl-light" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#D9984A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D9984A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="360" fill="url(#dl-bg)" />
      <rect width="480" height="360" fill="url(#dl-light)" />
      <path d="M165 360 L165 110 Q240 40 315 110 L315 360 Z" fill="#1E1413" stroke="#5E4634" strokeWidth="2" />
      <line x1="130" y1="275" x2="350" y2="115" stroke="#E8DEC8" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="350" y1="275" x2="130" y2="115" stroke="#B47B2B" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="240" cy="195" r="24" fill="none" stroke="#D9984A" strokeWidth="1.5" opacity="0.6" />
      <rect x="145" y="295" width="190" height="16" fill="#2B1F1C" />
      <rect x="120" y="311" width="240" height="22" fill="#211815" />
    </svg>
  );
}

export function SceneArtwork({ illustration, isUrgent = false }: SceneArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="flex flex-col">
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg border transition-colors duration-200 ${
          isUrgent ? 'border-[#B91C1C]' : 'border-[#D6CBB8]'
        } bg-[#171412]`}
      >
        {illustration.type === 'image' && !imgFailed ? (
          <img
            src={illustration.src}
            alt={illustration.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : illustration.type === 'svg' ? (
          <SvgChapterPlate variant={illustration.variant} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#1E1A17] p-6 text-center text-[#EDE5D5]">
            <BookOpen className="h-7 w-7 text-[#B47B2B]" aria-hidden="true" />
            <span className="font-display text-sm tracking-wide">{illustration.caption}</span>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#6B5E52]">
        {illustration.caption}
      </figcaption>
    </figure>
  );
}
