import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type PhoneFrameProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
  sizes = "220px",
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#070b14] p-1.5 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      <div className="mb-1.5 flex items-center justify-center">
        <span className="h-1 w-12 rounded-full bg-white/15" />
      </div>
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.1rem]">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          className="object-cover object-top"
          sizes={sizes}
        />
      </div>
    </div>
  );
}

type PhoneGalleryProps = {
  images: string[];
  title: string;
  children?: ReactNode;
};

export function PhoneGallery({ images, title }: PhoneGalleryProps) {
  return (
    <div className="mt-6 -mx-4 flex gap-4 overflow-x-auto px-4 pb-3 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 [&::-webkit-scrollbar]:hidden">
      {images.map((image, index) => (
        <PhoneFrame
          key={image}
          src={image}
          alt={`${title} screenshot ${index + 1}`}
          className="w-[46vw] max-w-[200px] shrink-0 snap-center sm:mx-auto sm:w-full sm:max-w-[220px] sm:shrink-0"
          sizes="(max-width: 640px) 46vw, 220px"
        />
      ))}
    </div>
  );
}
