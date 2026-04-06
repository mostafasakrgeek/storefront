export type ImageSetting = {
  id?: number | null;
  original_url?: string;
  thumb_url?: string;
  medium_url?: string;
  large_url?: string;
};

export type BestSellerSettings = {
  title?: string;
  promotional_banner?: ImageSetting;
  bannerImages?: string[];
};

export type HotDealsSettings = {
  title?: string;
  promotional_banner?: ImageSetting | ImageSetting[];
  bannerImages?: string[];
};
