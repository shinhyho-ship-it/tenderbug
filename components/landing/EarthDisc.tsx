import { useId } from "react";

type EarthDiscProps = {
  size?: number | string;
  className?: string;
};

const WORLD_PATH =
  "M40 240C60 180 120 130 180 150C200 140 210 120 240 120C260 120 270 130 290 120C310 110 330 110 350 130C360 145 380 150 400 150C420 155 450 175 460 210C470 240 450 250 440 270C430 290 420 310 390 320C360 330 340 340 320 360C300 380 290 390 260 390C230 390 210 360 190 350C170 340 140 340 120 320C100 300 90 280 80 260C70 250 60 250 40 240Z M150 200C140 220 140 240 150 250C170 260 180 275 200 280C220 285 230 270 240 250C250 230 260 220 260 200C260 180 240 160 230 160C220 160 160 185 150 200Z M310 200C300 220 310 250 330 260C350 270 360 280 370 300C380 320 400 320 420 300C440 280 430 250 410 230C390 210 380 200 360 190C340 180 320 180 310 200Z";

export default function EarthDisc({
  size = 320,
  className = "",
}: EarthDiscProps) {
  const uniqueId = useId().replace(/:/g, "");
  const clipId = `earthClip${uniqueId}`;
  const animationName = `earthPan${uniqueId}`;
  const animationClass = `earth-pan-${uniqueId}`;

  const dimension = typeof size === "number" ? `${size}px` : size;
  const css = `
    .${animationClass} {
      animation: ${animationName} 40s ease-in-out infinite;
      will-change: transform;
    }

    @keyframes ${animationName} {
      0% {
        transform: translateX(0);
      }
      50% {
        transform: translateX(-8%);
      }
      100% {
        transform: translateX(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .${animationClass} {
        animation: none;
      }
    }
  `;

  return (
    <div
      className={className}
      style={{ width: dimension, height: dimension }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 512 512"
        role="presentation"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="256" cy="256" r="256" />
          </clipPath>
        </defs>
        <g
          className={animationClass}
          clipPath={`url(#${clipId})`}
          style={{ transformOrigin: "50% 50%" }}
        >
          <rect width="512" height="512" fill="transparent" />
          <g fill="#000" fillRule="evenodd" opacity="0.9">
            <path d={WORLD_PATH} />
          </g>
        </g>
      </svg>
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </div>
  );
}
