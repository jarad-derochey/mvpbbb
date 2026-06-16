// Mux live-streaming adapter.
// Today: returns a public Mux sample stream so the UI shows a real playing
// video in place of the kennel's (not-yet-installed) camera hardware.
// Codex: fill createLiveStream/getStreamStatus with the real Mux Node SDK.

export type MuxStream = {
  playbackId: string
  status: "live" | "idle" | "offline"
  // HLS URL derived from the playback id — works with any HLS player.
  hlsUrl: string
}

const hasMux = Boolean(process.env.MUX_TOKEN_ID && process.env.MUX_TOKEN_SECRET)

export function muxHlsUrl(playbackId: string) {
  return `https://stream.mux.com/${playbackId}.m3u8`
}

// Returns the playable stream for a given playback id. Mock-safe.
export async function getStream(playbackId: string): Promise<MuxStream> {
  // TODO(codex): when hasMux, call mux.video.liveStreams or playbackIds to
  // resolve real status. For the demo every seeded sample id is "live".
  return {
    playbackId,
    status: "live",
    hlsUrl: muxHlsUrl(playbackId),
  }
}

// Provision a new live stream for a kennel camera.
export async function createLiveStream(): Promise<{ streamKey: string; playbackId: string }> {
  if (!hasMux) {
    // Mock: hand back a sample playback id so the UI keeps working.
    return { streamKey: "mock-stream-key", playbackId: "DS00Spx1CV902MCtPj5WknGlR102V5HFkDe" }
  }
  // TODO(codex): const mux = new Mux(); const ls = await mux.video.liveStreams.create({...})
  // return { streamKey: ls.stream_key, playbackId: ls.playback_ids[0].id }
  throw new Error("Mux configured but createLiveStream not yet implemented")
}

export const muxEnabled = hasMux
