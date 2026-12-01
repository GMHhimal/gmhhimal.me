export type Clip = {
  id: string
  title: string
  subtitle: string
  video?: string
  poster?: string
  accent: string
  fit?: 'contain' | 'cover'
}

// All eight videos are locally hosted in public/showreel/ and ready to play.
// A poster image is generated from each original video for a lightweight first load.
export const shortFormClips: Clip[] = [
  { id: 'short-01', title: 'Burger Motion Ad', subtitle: 'FOOD AD / MOTION DESIGN', accent: '#fa573a', video: '/showreel/burger-motion-ad.mp4', poster: '/showreel/burger-motion-ad.webp', fit: 'contain' },
  { id: 'short-02', title: 'Fashion Edit', subtitle: 'FASHION / SOCIAL VIDEO', accent: '#ffc2a8', video: '/showreel/fashion-edit.mp4', poster: '/showreel/fashion-edit.webp' },
  { id: 'short-03', title: 'Kids Footwear Reel', subtitle: 'PRODUCT / SOCIAL AD', accent: '#ffab43', video: '/showreel/kids-footwear-reel.mp4', poster: '/showreel/kids-footwear-reel.webp' },
  { id: 'short-04', title: 'Social Story Edit', subtitle: 'SHORT-FORM / EDITING', accent: '#a2d6e6', video: '/showreel/social-story-edit.mp4', poster: '/showreel/social-story-edit.webp' },
]

export const longFormClips: Clip[] = [
  { id: 'long-01', title: 'Animated Explainer', subtitle: '2D ANIMATION / STORYTELLING', accent: '#f1ae4e', video: '/showreel/animated-explainer.mp4', poster: '/showreel/animated-explainer.webp' },
  { id: 'long-02', title: 'Hologram Stage VFX', subtitle: '3D / VISUAL EFFECTS', accent: '#8cb8ff', video: '/showreel/hologram-show.mp4', poster: '/showreel/hologram-show.webp' },
  { id: 'long-03', title: 'Kids Footwear Commercial', subtitle: 'BRAND / VIDEO EDITING', accent: '#ff9c72', video: '/showreel/kids-footwear-ad.mp4', poster: '/showreel/kids-footwear-ad.webp' },
  { id: 'long-04', title: 'City VFX Sequence', subtitle: 'CINEMATIC / COMPOSITING', accent: '#a7cbff', video: '/showreel/city-vfx.mp4', poster: '/showreel/city-vfx.webp' },
]
