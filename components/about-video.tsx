"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const startVideo = async () => {
    try {
      await videoRef.current?.play();
      setHasStarted(true);
    } catch {
      // Keep the visible thumbnail in place if playback cannot start.
      setHasStarted(false);
    }
  };

  return (
    <div className="relative aspect-[2.5/1] w-full overflow-hidden rounded-lg bg-slate-900">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full"
        controls
        preload="none"
        playsInline
        poster="/images/aboutpage/about_video.png"
        onPlay={() => setHasStarted(true)}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {!hasStarted && (
        <div className="absolute inset-0 z-10">
          <Image
            src="/images/aboutpage/about_video.png"
            alt="Team meeting video thumbnail"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
            priority
          />
          <button
            type="button"
            onClick={startVideo}
            aria-label="Play SkillKwiz introduction video"
            className="absolute inset-0 flex items-center justify-center bg-black/5 transition hover:bg-black/15 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#00418d] text-white shadow-lg transition-transform hover:scale-105 sm:h-28 sm:w-28">
              <Play className="ml-1 h-10 w-10 fill-current sm:h-14 sm:w-14" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
