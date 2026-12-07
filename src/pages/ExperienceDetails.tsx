import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
//   ArrowRight,
  ArrowUpRight,
  Check,
//   ChevronDown,
  Heart,
} from 'lucide-react';

import { experiences, optionalAddons } from '../data/experiences';

import './ExperienceDetails.css';

export default function ExperienceDetails() {

  const { slug } = useParams();

  const experience = experiences.find(
    (item) => item.slug === slug
  );

  const [activeImage, setActiveImage] = useState(0);

  if (!experience) {
    return (
      <div className="container section-padding">
        <h1 className="section-title">
          Experience not found.
        </h1>

        <Link to="/experiences" className="text-link">
          Back to Experiences
        </Link>
      </div>
    );
  }

  const handleEnquiry = () => {
    window.location.href =
      `/contact?experience=${experience.slug}`;
  };

  return (

    <div className="experience-details-page">

      {/* HERO */}

      <section className="detail-hero">

        <img
          src={experience.image}
          alt={experience.title}
        />

        <div className="detail-hero-overlay" />

        <div className="detail-hero-content">

          <span className="section-label">
            THE HARMONY COLLECTION
          </span>

          <h1>{experience.title}</h1>

          <p>{experience.subtitle}</p>

          <button
            className="detail-hero-btn"
            onClick={handleEnquiry}
          >
            Enquire About This Experience
            <ArrowUpRight size={17} />
          </button>

        </div>

      </section>


      {/* BREADCRUMB */}

      <div className="container detail-breadcrumb">

        <Link to="/experiences">
          <ArrowLeft size={15} />
          All Experiences
        </Link>

        <span>/</span>

        <span>{experience.title}</span>

      </div>


      {/* OVERVIEW */}

      <section className="detail-overview section-padding">

        <div className="container detail-overview-grid">

          <div>

            <span className="section-label">
              A MOMENT JUST FOR YOU
            </span>

            <h2 className="section-title">
              {experience.title}
              <br />
              <em>made memorable.</em>
            </h2>

          </div>

          <div className="detail-overview-content">

            <p>{experience.description}</p>

            <p>{experience.details}</p>

            <div className="detail-price-box">

              <div>
                <span>STARTING FROM</span>
                <strong>{experience.price}</strong>
              </div>

              <div>
                <span>GUESTS</span>
                <strong>{experience.guests}</strong>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* GALLERY */}

      <section className="detail-gallery-section">

        <div className="container">

          <div className="detail-gallery-main">

            <img
              src={experience.gallery[activeImage]}
              alt={`${experience.title} gallery`}
            />

          </div>

          <div className="detail-gallery-thumbnails">

            {experience.gallery.map((image, index) => (

              <button
                key={image}
                className={
                  activeImage === index ? 'active' : ''
                }
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1}`}
              >

                <img src={image} alt="" />

              </button>

            ))}

          </div>

        </div>

      </section>


      {/* INCLUSIONS */}

      <section className="detail-inclusions section-padding">

        <div className="container detail-inclusions-grid">

          <div>

            <span className="section-label">
              THOUGHTFULLY PREPARED
            </span>

            <h2 className="section-title">
              What's
              <br />
              <em>included.</em>
            </h2>

            <p className="section-description">
              Every detail is taken care of so you can
              focus on enjoying your celebration.
            </p>

          </div>

          <div className="detail-inclusion-list">

            {experience.inclusions.map((item, index) => (

              <div key={item}>

                <span>0{index + 1}</span>

                <p>{item}</p>

                <Check size={17} />

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* PERFECT FOR */}

      <section className="detail-ideal-section section-padding">

        <div className="container">

          <div className="section-header centered">

            <span className="section-label">
              MADE FOR YOUR MOMENTS
            </span>

            <h2 className="section-title">
              Perfect for...
            </h2>

          </div>

          <div className="ideal-grid">

            {experience.idealFor.map((occasion) => (

              <div className="ideal-card" key={occasion}>

                <Heart size={21} strokeWidth={1.3} />

                <h3>{occasion}</h3>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ADD ONS */}

      <section className="detail-addons section-padding">

        <div className="container">

          <div className="section-header centered">

            <span className="section-label">
              MAKE IT EXTRA SPECIAL
            </span>

            <h2 className="section-title">
              A little something extra.
            </h2>

            <p className="section-description">
              Personalise your experience with
              beautiful finishing touches.
            </p>

          </div>

          <div className="detail-addon-list">

            {optionalAddons.map((addon) => (

              <div key={addon.title}>

                <h3>{addon.title}</h3>

                <p>{addon.description}</p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="detail-final-cta">

        <div className="container">

          <span className="section-label">
            YOUR MOMENT STARTS HERE
          </span>

          <h2>
            Let's make it
            <br />
            <em>happen.</em>
          </h2>

          <p>
            Tell us a little about your plans.
            We'll take care of the details.
          </p>

          <button
            className="primary-btn"
            onClick={handleEnquiry}
          >
            Enquire Now
            <ArrowUpRight size={17} />
          </button>

        </div>

      </section>


    </div>
  );
}