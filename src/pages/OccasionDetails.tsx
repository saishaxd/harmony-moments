import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Heart,
} from 'lucide-react';

import { occasions } from '../data/occasions';

import './OccasionDetails.css';

export default function OccasionDetails() {

  const { slug } = useParams();

  const occasion = occasions.find(
    (item) => item.slug === slug
  );

  const [activeImage, setActiveImage] = useState(0);

  if (!occasion) {
    return (
      <div className="container section-padding">
        <h2>Occasion not found.</h2>
        <Link to="/occasions">Back to Occasions</Link>
      </div>
    );
  }

  const enquiryLink =
    `/contact?occasion=${occasion.slug}`;

  return (
    <main className="occasion-details">

      {/* HERO */}

      <section className="occasion-detail-hero">

        <img src={occasion.image} alt={occasion.title} />

        <div className="occasion-detail-overlay" />

        <div className="occasion-detail-content">

          <span className="section-label">
            CELEBRATE WITH HARMONY MOMENTS
          </span>

          <h1>{occasion.title}</h1>

          <p>{occasion.subtitle}</p>

          <Link to={enquiryLink} className="primary-btn">
            Plan Your Celebration
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>


      {/* BREADCRUMB */}

      <div className="container occasion-breadcrumb">

        <Link to="/occasions">
          <ArrowLeft size={15} />
          All Occasions
        </Link>

        <span>/</span>

        <span>{occasion.title}</span>

      </div>


      {/* INTRO */}

      <section className="section-padding">

        <div className="container occasion-detail-intro">

          <span className="section-label">
            YOUR MOMENT, YOUR WAY
          </span>

          <h2 className="section-title">
            Every detail.
            <br />
            <em>Thoughtfully considered.</em>
          </h2>

          <p className="section-description">
            {occasion.description}
          </p>

        </div>

      </section>


      {/* GALLERY */}

      <section className="occasion-detail-gallery section-padding">

        <div className="container">

          <div className="section-header centered">

            <span className="section-label">
              A LITTLE INSPIRATION
            </span>

            <h2 className="section-title">
              {occasion.title}, styled beautifully.
            </h2>

          </div>

          <div className="occasion-detail-main-image">

            <img
              src={occasion.gallery[activeImage]}
              alt={`${occasion.title} inspiration`}
            />

          </div>

          <div className="occasion-detail-thumbnails">

            {occasion.gallery.map((image, index) => (

              <button
                key={image}
                className={activeImage === index ? 'active' : ''}
                onClick={() => setActiveImage(index)}
              >

                <img src={image} alt="" />

              </button>

            ))}

          </div>

        </div>

      </section>


      {/* PERFECT FOR */}

      <section className="occasion-detail-ideal section-padding">

        <div className="container">

          <div className="section-header centered">

            <span className="section-label">
              MAKE IT YOURS
            </span>

            <h2 className="section-title">
              Perfect for your...
            </h2>

          </div>

          <div className="occasion-ideal-grid">

            {occasion.idealFor.map((item) => (

              <div key={item}>

                <Heart size={22} />

                <h3>{item}</h3>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* WHAT WE TAKE CARE OF */}

      <section className="occasion-detail-included section-padding">

        <div className="container occasion-included-inner">

          <div>

            <span className="section-label">
              LEAVE THE DETAILS TO US
            </span>

            <h2 className="section-title">
              You celebrate.
              <br />
              <em>We'll handle the rest.</em>
            </h2>

          </div>

          <div className="occasion-included-list">

            {[
              'Thoughtfully styled setup',
              'Personalised styling options',
              'Setup before your arrival',
              'Complete pack-down afterwards',
            ].map((item) => (

              <div key={item}>
                <Check size={17} />
                <p>{item}</p>
              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="occasion-detail-cta">

        <div className="container">

          <span className="section-label">
            LET'S CREATE SOMETHING BEAUTIFUL
          </span>

          <h2>
            Your celebration,
            <br />
            <em>your story.</em>
          </h2>

          <p>
            Tell us what you have in mind.
            We'll help bring it to life.
          </p>

          <Link to={enquiryLink} className="primary-btn">
            Enquire Now
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
}