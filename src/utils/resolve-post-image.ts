import type { ImageMetadata } from 'astro'

const postAssetModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/posts/_assets/**/*.{jpeg,jpg,png,gif,webp}'
)

export async function resolvePostImage(src: string | ImageMetadata): Promise<string> {
  if (typeof src !== 'string') return src.src
  if (!src.startsWith('./_assets/')) return src

  const imagePath = `/src/content/posts/${src.slice(2)}`
  const loadImage = postAssetModules[imagePath]
  if (!loadImage) {
    throw new Error(`[Image] Could not find post asset "${src}" in src/content/posts/_assets`)
  }

  return (await loadImage()).default.src
}
