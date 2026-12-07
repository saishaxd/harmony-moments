import { Link } from 'react-router-dom';

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Flower2,
  Sparkles,
} from 'lucide-react';

import { experiences, optionalAddons } from '../data/experiences';

import './Experiences.css';

export default function Experiences() {

  return (
    <div className="experiences-page">

      {/* HERO */}

      <section className="experiences-hero">

        <div className="experiences-hero-image" />

        <div className="experiences-hero-overlay" />

        <div className="experiences-hero-content">

          <span className="section-label">
            THE HARMONY COLLECTION
          </span>

          <h1>
            Experiences
            <br />
            <em>made memorable.</em>
          </h1>

          <p>
            Thoughtfully styled celebrations,
            designed around you and the moments
            that matter most.
          </p>

          <a href="#our-experiences" className="primary-btn">
            Explore Our Experiences
            <ArrowRight size={17} />
          </a>

        </div>

      </section>


      {/* INTRO */}

      <section className="experience-intro section-padding">

        <div className="container experience-intro-inner">

          <span className="section-label">
            SOMETHING FOR EVERY OCCASION
          </span>

          <h2 className="section-title">
            Your moment.
            <br />
            <em>Your kind of celebration.</em>
          </h2>

          <p className="section-description">
            Whether you're planning something intimate
            for two, gathering your favourite people
            or transforming your own space, we have
            an experience to make it special.
          </p>

        </div>

      </section>


      {/* EXPERIENCE CARDS */}

      <section
        className="experience-showcase section-padding"
        id="our-experiences"
      >

        <div className="container">

          {experiences.map((experience, index) => (

            <article
              className={`showcase-card ${
                index % 2 !== 0 ? 'showcase-reverse' : ''
              }`}
              key={experience.slug}
            >

              <Link
                to={`/experiences/${experience.slug}`}
                className="showcase-image"
              >

                <img
                  src={experience.image}
                  alt={experience.title}
                  loading="lazy"
                />

                <span className="showcase-number">
                  0{index + 1}
                </span>

                <span className="showcase-image-arrow">
                  <ArrowUpRight size={23} />
                </span>

              </Link>


              <div className="showcase-content">

                <span className="section-label">
                  {experience.subtitle}
                </span>

                <h2>{experience.title}</h2>

                <p className="showcase-description">
                  {experience.description}
                </p>

                <div className="showcase-meta">

                  <div>
                    <span>STARTING FROM</span>
                    <strong>{experience.price}</strong>
                  </div>

                  <div>
                    <span>GUESTS</span>
                    <strong>{experience.guests}</strong>
                  </div>

                </div>

                <div className="showcase-inclusions">

                  {experience.inclusions.slice(0, 4).map((item) => (

                    <div key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </div>

                  ))}

                </div>

                <Link
                  to={`/experiences/${experience.slug}`}
                  className="primary-btn"
                >
                  Discover This Experience
                  <ArrowUpRight size={17} />
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* COMMON INCLUSIONS */}

      <section className="included-section section-padding">

        <div className="container included-inner">

          <div className="included-heading">

            <span className="section-label">
              THE LITTLE DETAILS
            </span>

            <h2 className="section-title">
              Beautifully considered.
              <br />
              <em>From start to finish.</em>
            </h2>

            <p className="section-description">
              Every experience is thoughtfully styled
              and prepared before you arrive.
              All you need to do is enjoy the moment.
            </p>

          </div>

          <div className="included-list">

            {[
              'Beautifully styled low table',
              'Comfortable cushions and seating',
              'Candles and decorative details',
              'Complete setup before arrival',
              'Pack-down after your celebration',
            ].map((item, index) => (

              <div className="included-item" key={item}>

                <span>0{index + 1}</span>

                <p>{item}</p>

                <Check size={17} />

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* OPTIONAL ADD ONS */}

      <section className="addons-section section-padding">

        <div className="container">

          <div className="section-header centered">

            <span className="section-label">
              MAKE IT PERSONAL
            </span>

            <h2 className="section-title">
              The finishing touches.
            </h2>

            <p className="section-description">
              Add a little something extra to make
              your experience uniquely yours.
            </p>

          </div>


          <div className="addons-grid">

            {optionalAddons.map((addon, index) => (

              <article className="addon-card" key={addon.title}>

                <div className="addon-icon">
                  {index === 0 ? <Sparkles /> : <Flower2 />}
                </div>

                <span>0{index + 1}</span>

                <h3>{addon.title}</h3>

                <p>{addon.description}</p>

              </article>

            ))}

          </div>

          <p className="addons-note">
            All additions are optional and quoted
            according to your preferences.
          </p>

        </div>

      </section>


      {/* CTA */}

      <section className="experience-final-cta">

        <div className="container">

          <span className="section-label">
            LET'S MAKE IT HAPPEN
          </span>

          <h2>
            Have something
            <br />
            <em>special in mind?</em>
          </h2>

          <p>
            Tell us what you're celebrating.
            We'd love to help bring your vision to life.
          </p>

          <Link to="/contact" className="primary-btn">
            Start Your Enquiry
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}