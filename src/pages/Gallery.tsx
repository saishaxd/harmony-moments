import { useEffect, useState } from "react";

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

import { galleryImages, galleryCategories } from "../data/gallery";

import "./Gallery.css";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory);

  const currentIndex = filteredImages.findIndex(
    (image) => image.id === selectedImage,
  );

  const currentImage = filteredImages[currentIndex];

  const closeLightbox = () => setSelectedImage(null);

  const showNext = () => {
    if (currentIndex === -1) return;

    const nextIndex = (currentIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex].id);
  };

  const showPrevious = () => {
    if (currentIndex === -1) return;

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;

    setSelectedImage(filteredImages[previousIndex].id);
  };

  // Keyboard controls

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedImage === null) return;

      if (event.key === "Escape") closeLightbox();

      if (event.key === "ArrowRight") showNext();

      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, currentIndex, filteredImages]);

  // Prevent background scrolling

  useEffect(() => {
    document.body.style.overflow = selectedImage !== null ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <main className="gallery-page">
      {/* HERO */}

      <section className="gallery-hero">
        <div className="gallery-hero-image" />

        <div className="gallery-hero-overlay" />

        <div className="gallery-hero-content">
          <span className="section-label">
            A COLLECTION OF BEAUTIFUL MOMENTS
          </span>

          <h1>
            Moments
            <br />
            <em>in harmony.</em>
          </h1>

          <p>
            A glimpse into the celebrations, little details and memories we've
            had the joy of creating.
          </p>
        </div>
      </section>

      {/* INTRO */}

      <section className="gallery-intro section-padding">
        <div className="container">
          <span className="section-label">THE HARMONY COLLECTION</span>

          <h2 className="section-title">
            Every picture tells
            <br />
            <em>a beautiful story.</em>
          </h2>

          <p className="section-description">
            From intimate moments to grand celebrations, explore some of the
            experiences we've thoughtfully brought to life.
          </p>
        </div>
      </section>

      {/* FILTERS + GALLERY */}

      <section className="gallery-collection section-padding">
        <div className="container">
          <div className="gallery-filters">
            {galleryCategories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedImage(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((item, index) => (
              <button
                className={`gallery-item gallery-item-${index % 6}`}
                key={item.id}
                onClick={() => setSelectedImage(item.id)}
                aria-label={`View ${item.title}`}
              >
                <img src={item.src} alt={item.title} loading="lazy" />

                <div className="gallery-item-overlay">
                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>

                  <ArrowUpRight size={22} />
                </div>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <p className="gallery-empty">
              No photographs available in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* INSTAGRAM */}

      <section className="gallery-instagram section-padding">
        <div className="container instagram-inner">
          <div className="instagram-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="18" cy="6" r="1" fill="currentColor" />
            </svg>
          </div>

          <span className="section-label">FOLLOW OUR JOURNEY</span>

          <h2 className="section-title">
            A little more
            <br />
            <em>harmony on your feed.</em>
          </h2>

          <p className="section-description">
            Follow us on Instagram for more beautiful setups, behind-the-scenes
            moments and celebration inspiration.
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            Follow Us on Instagram
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* LIGHTBOX */}

      {selectedImage !== null && currentImage && (
        <div className="gallery-lightbox" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            <ArrowLeft size={25} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={currentImage.src} alt={currentImage.title} />

            <div className="lightbox-caption">
              <span>{currentImage.category}</span>

              <h3>{currentImage.title}</h3>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <ArrowRight size={25} />
          </button>
        </div>
      )}
    </main>
  );
}
