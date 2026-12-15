import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '../data/portfolio';

export default function ProjectGallery({
  project,
}: {
  project: Project;
}) {
  const images = project.gallery ?? [];

  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);

  function navigate(direction: number) {
    setActive((current) =>
      (current + direction + images.length) % images.length
    );
    setZoom(1);
    setFailed(false);
  }

  useEffect(() => {
    if (!expanded) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        setExpanded(false);
        setZoom(1);
      }

      if (event.key === 'ArrowRight') {
        setActive((current) =>
          (current + 1) % images.length
        );
        setZoom(1);
        setFailed(false);
      }

      if (event.key === 'ArrowLeft') {
        setActive((current) =>
          (current - 1 + images.length) % images.length
        );
        setZoom(1);
        setFailed(false);
      }
    }

    window.addEventListener('keydown', handleKey, true);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKey,
        true
      );
    };
  }, [expanded, images.length]);

  if (!images.length) return null;

  const image = images[active];

  const gallery = (
    <div
      className={`as-project-gallery ${
        expanded ? 'as-gallery-expanded' : ''
      }`}
    >
      {/* Gallery header */}
      <div className="as-gallery-header">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#00D9FF]">
            PACKET TRACER GALLERY
          </p>

          <p className="mt-1 text-xs text-mist">
            Original project screenshots
          </p>
        </div>

        <button
          type="button"
          className="as-gallery-btn"
          onClick={() => {
            setExpanded(!expanded);
            setZoom(1);
          }}
        >
          {expanded ? '✕ Close' : '⛶ Expand'}
        </button>
      </div>

      {/* Main image */}
      <div
        className="as-gallery-viewport"
        data-lenis-prevent
      >
        {failed ? (
          <div className="p-8 text-center">
            <p className="text-sm text-mist">
              Unable to load the screenshot.
            </p>

            <a
              href={image.src}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-[#00D9FF]"
            >
              Open original image ↗
            </a>
          </div>
        ) : (
          <img
            key={image.src}
            src={image.src}
            alt={image.caption}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            style={{
              width: `${zoom * 100}%`,
              maxWidth: 'none',
            }}
          />
        )}
      </div>

      {/* Image information */}
      <div className="as-gallery-caption">
        <p className="text-sm font-semibold text-bone">
          {image.caption}
        </p>

        <span className="text-xs text-mist">
          {active + 1} / {images.length}
        </span>
      </div>

      {/* Gallery controls */}
      <div className="as-gallery-controls">
        <button
          type="button"
          className="as-gallery-btn"
          disabled={images.length < 2}
          onClick={() => navigate(-1)}
          aria-label="Previous image"
        >
          ←
        </button>

        <button
          type="button"
          className="as-gallery-btn"
          disabled={zoom <= 1}
          onClick={() =>
            setZoom((value) => Math.max(1, value - 0.25))
          }
          aria-label="Zoom out"
        >
          −
        </button>

        <button
          type="button"
          className="as-gallery-btn"
          onClick={() => setZoom(1)}
          aria-label="Reset zoom"
        >
          {Math.round(zoom * 100)}%
        </button>

        <button
          type="button"
          className="as-gallery-btn"
          disabled={zoom >= 3}
          onClick={() =>
            setZoom((value) => Math.min(3, value + 0.25))
          }
          aria-label="Zoom in"
        >
          +
        </button>

        <button
          type="button"
          className="as-gallery-btn"
          disabled={images.length < 2}
          onClick={() => navigate(1)}
          aria-label="Next image"
        >
          →
        </button>
      </div>

      {/* Image thumbnails */}
      {images.length > 1 && (
        <div className="as-gallery-thumbnails">
          {images.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`View ${item.caption}`}
              aria-pressed={active === index}
              className={`as-gallery-thumbnail ${
                active === index
                  ? 'as-gallery-thumbnail-active'
                  : ''
              }`}
              onClick={() => {
                setActive(index);
                setZoom(1);
                setFailed(false);
              }}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
              />

              <span>{item.caption}</span>
            </button>
          ))}
        </div>
      )}

      <div className="px-4 pb-4 text-center">
        <a
          href={image.src}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#00D9FF] hover:underline"
        >
          View original resolution ↗
        </a>
      </div>
    </div>
  );

  return expanded
    ? createPortal(gallery, document.body)
    : gallery;
}