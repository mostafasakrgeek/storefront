import Image from "next/image";

type BannerProps = {
  images: string[]; // 1, 2, or 3 images
};

export function Banner({ images }: BannerProps) {
  if (!images || images.length === 0) return null;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/images/placeholder.svg';
  };

  // Single full-width image at intrinsic height
  if (images.length === 1) {
    return (
      <div className="w-full">
        <Image
          src={images[0]}
          alt="Banner"
          width={0}
          height={0}
          sizes="100vw"
          className="block w-full h-auto"
          onError={handleImageError}
        />
      </div>
    );
  }

  // Multiple images: stack vertically on small screens, side by side on md+
  // Calculate the viewport width per image based on count
  const imageCount = images.length;
  const desktopWidth = imageCount === 2 ? '50vw' : '33vw'; // 50% for 2 images, 33% for 3 images

  return (
    <div
      className="flex flex-col md:flex-row w-full gap-1 sm:gap-4 md:gap-6"
    >
      {images.map((img, idx) => (
        <div key={idx} className="flex-1">
          <Image
            src={img}
            alt={`Banner ${idx + 1}`}
            width={0}
            height={0}
            sizes={`(max-width: 768px) 100vw, ${desktopWidth}`}
            className="block w-full h-auto"
            onError={handleImageError}
          />
        </div>
      ))}
    </div>
  );
}
