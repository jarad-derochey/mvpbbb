"use client"

import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"

export function HlsPlayer({
  src,
  poster,
  className,
}: {
  src: string
  poster?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [errored, setErrored] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari has native HLS.
      video.src = src
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: true })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setErrored(true)
      })
    } else {
      setErrored(true)
    }

    return () => {
      hls?.destroy()
    }
  }, [src])

  if (errored) {
    return (
      <div className={className} aria-label="Live stream unavailable">
        <div className="flex h-full w-full items-center justify-center bg-ink text-sm text-white/60">
          Stream offline
        </div>
      </div>
    )
  }

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      controls
    />
  )
}
