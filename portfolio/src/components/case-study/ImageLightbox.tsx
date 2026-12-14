import * as React from "react";
import type { CaseStudyImage } from "@/types/caseStudy";

type ImageLightboxProps = {
  image: CaseStudyImage | null;
  onClose: () => void;
};

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);
  const isTallSheet = Boolean(
    image?.width && image?.height && image.height / image.width > 3
  );

  React.useEffect(() => {
    if (!image) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="cs-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <div className="cs-lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="cs-lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          close ×
        </button>
        {isTallSheet ? (
          <div className="cs-lightbox-scroll">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              decoding="async"
              className="cs-lightbox-img-tall"
            />
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            decoding="async"
            className="cs-lightbox-img"
          />
        )}
        {image.caption && <p className="cs-lightbox-cap">{image.caption}</p>}
      </div>
    </div>
  );
}
