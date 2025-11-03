/**
 * to handle missing fields from the public API.
 * Optional + nullable fields keep the UI resilient without defensive checks everywhere.
 */
export interface IPhoto {
  id?: string;
  width?: number;
  height?: number;
  color?: string | null;

  description?: string | null;
  alt_description?: string | null;

  urls?: {
    raw?: string;
    full?: string;
    regular?: string;
    small?: string;
    thumb?: string;
    small_s3?: string;
  };

  links?: {
    self?: string;
    html?: string;
    download?: string;
    download_location?: string;
  };

  user?: {
    id?: string;
    username?: string;
    name?: string;
    first_name?: string;
    last_name?: string;
    portfolio_url?: string | null;
    location?: string | null;

    profile_image?: {
      large?: string;
      medium?: string;
      small?: string;
    };
  };

  likes?: number;
  views?: number;
}
