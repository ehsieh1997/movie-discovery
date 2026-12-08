export type RatingTier = "featured" | "standard";

/** Movies at or above this rating get extra space in the mosaic layout. */
export const FEATURED_RATING_THRESHOLD = 7.5;

export function getRatingTier(rating: number): RatingTier {
  return rating >= FEATURED_RATING_THRESHOLD ? "featured" : "standard";
}
