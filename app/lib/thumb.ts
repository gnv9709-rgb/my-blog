import type { Video } from '../types';

/**
 * Resolve the best available thumbnail source for a video.
 * Priority: explicit thumbnail → YouTube still → null (external clip with no capture).
 */
export function thumbSrc(
  video: Video,
  quality: 'hq' | 'max' = 'hq',
): string | null {
  if (video.thumbnail) return video.thumbnail;
  if (video.youtubeId) {
    // Shorts: the landscape stills (hq/maxres) are 4:3/16:9 letterboxed frames
    // that blur when cropped to 9:16. `oardefault` is the channel's real
    // thumbnail at its original 1080×1920 aspect ratio.
    if (video.vertical) {
      return `https://img.youtube.com/vi/${video.youtubeId}/oardefault.jpg`;
    }
    const variant = quality === 'max' ? 'maxresdefault' : 'hqdefault';
    return `https://img.youtube.com/vi/${video.youtubeId}/${variant}.jpg`;
  }
  return null;
}
