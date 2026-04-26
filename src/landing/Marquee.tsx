import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

import amazonLogo from "../assets/logo/amazon.svg";
import spotifyLogo from "../assets/logo/spotify.svg";
import cloudFlareLogo from "../assets/logo/cloudflare.svg";
import grammarlyLogo from "../assets/logo/grammarly.svg";
import netflixLogo from "../assets/logo/netflix.svg";
import wordpressLogo from "../assets/logo/wordpress.svg";
import webhookLogo from "../assets/logo/webhook.svg";
import togetherLogo from "../assets/logo/together.svg";

gsap.registerPlugin(useGSAP);

type Props = {
  isReversed?: boolean;
  className?: string;
};

type BrandLogo = {
  src: string;
  alt: string;
};

const BRAND_LOGOS: BrandLogo[] = [
  { src: amazonLogo, alt: "Amazon" },
  { src: spotifyLogo, alt: "Spotify" },
  { src: cloudFlareLogo, alt: "Cloudflare" },
  { src: grammarlyLogo, alt: "Grammarly" },
  { src: netflixLogo, alt: "Netflix" },
  { src: wordpressLogo, alt: "WordPress" },
  { src: webhookLogo, alt: "Webhook" },
  { src: togetherLogo, alt: "Together" },
];

const ELEMENTS = [...BRAND_LOGOS, ...BRAND_LOGOS];

export default function Marquee({ isReversed = false, className }: Props) {
  const movingContainer = useRef<HTMLDivElement>(null);
  const timeline = useRef<GSAPTimeline>(null);
  const timelineTimeScaleTween = useRef<GSAPTween>(null);

  useGSAP(() => {
    if (!movingContainer.current) return;

    gsap.set(movingContainer.current, {
      xPercent: isReversed ? -50 : 0,
    });

    timeline.current = gsap
      .timeline({ defaults: { ease: "none", repeat: -1 } })
      .to(movingContainer.current, {
        xPercent: isReversed ? 0 : -50,
        duration: 20,
      })
      .set(movingContainer.current, { xPercent: 0 });
  }, [isReversed]);

  const onPointerEnter = () => {
    if (!timeline.current) return;
    timelineTimeScaleTween.current?.kill();
    timelineTimeScaleTween.current = gsap.to(timeline.current, {
      timeScale: 0.25,
      duration: 0.4,
    });
  };

  const onPointerLeave = () => {
    if (!timeline.current) return;
    timelineTimeScaleTween.current?.kill();
    timelineTimeScaleTween.current = gsap.to(timeline.current, {
      timeScale: 1,
      duration: 0.2,
    });
  };

  return (
    <div
      className={twMerge("max-w-full select-none overflow-hidden", className)}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
      }}
    >
      <div ref={movingContainer} className="flex w-fit items-center gap-12">
        {ELEMENTS.map((logo, index) => (
          <img
            key={index}
            src={logo.src}
            alt={logo.alt}
            className="h-16 w-auto shrink-0 opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </div>
    </div>
  );
}
