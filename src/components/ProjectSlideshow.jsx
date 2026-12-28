import { useState, useRef } from 'react';
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize,
  FiX
} from 'react-icons/fi';
import '../styles/ProjectSlideshow.css';

function ProjectSlideshow({ screenshots = [], title, fallback }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const dialogRef = useRef(null);

  const total = screenshots.length;

  if (total === 0) {
    return fallback;
  }

  const getImageUrl = (path) => {
    if (/^https?:\/\//i.test(path)) {
      return path;
    }

    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
  };

  const previousSlide = () => {
    setCurrentIndex(index => (index - 1 + total) % total);
  };

  const nextSlide = () => {
    setCurrentIndex(index => (index + 1) % total);
  };

  const openPreview = () => {
    dialogRef.current?.showModal();
  };

  const closePreview = () => {
    dialogRef.current?.close();
  };

  const renderNavigation = () => (
    <>
      {total > 1 && (
        <>
          <button
            type="button"
            className="slide-arrow slide-prev"
            onClick={previousSlide}
            aria-label="Previous screenshot"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            className="slide-arrow slide-next"
            onClick={nextSlide}
            aria-label="Next screenshot"
          >
            <FiChevronRight />
          </button>
        </>
      )}
    </>
  );

  return (
    <>
      <div
        className="project-slideshow"
        role="group"
        aria-label={`${title} screenshots`}
      >
        <img
          src={getImageUrl(screenshots[currentIndex])}
          alt={`${title} - Screenshot ${currentIndex + 1}`}
          className="slide-image"
          loading="lazy"
        />

        {renderNavigation()}

        <button
          type="button"
          className="slide-expand"
          onClick={openPreview}
          aria-label="Expand screenshot"
        >
          <FiMaximize />
        </button>

        <span className="slide-counter" aria-live="polite">
          {currentIndex + 1} / {total}
        </span>

        {total > 1 && (
          <div className="slide-dots">
            {screenshots.map((_, index) => (
              <button
                type="button"
                key={index}
                className={
                  index === currentIndex
                    ? 'slide-dot active'
                    : 'slide-dot'
                }
                onClick={() => setCurrentIndex(index)}
                aria-label={`View screenshot ${index + 1}`}
                aria-pressed={index === currentIndex}
              />
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="screenshot-modal"
        aria-label={`${title} screenshot preview`}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') previousSlide();
          if (event.key === 'ArrowRight') nextSlide();
        }}
      >
        <div className="screenshot-modal-header">
          <span>{title}</span>

          <button
            type="button"
            className="modal-close"
            onClick={closePreview}
            aria-label="Close screenshot preview"
          >
            <FiX />
          </button>
        </div>

        <div className="screenshot-modal-body">
          <img
            src={getImageUrl(screenshots[currentIndex])}
            alt={`${title} - Screenshot ${currentIndex + 1}`}
          />

          {renderNavigation()}
        </div>

        <div className="screenshot-modal-footer">
          {currentIndex + 1} / {total}
        </div>
      </dialog>
    </>
  );
}

export default ProjectSlideshow;