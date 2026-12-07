import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";

import { occasions, additionalOccasions } from "../data/occasions";

import "./Occasions.css";

export default function Occasions() {
  return (
    <main className="occasions-page">

      {/* HERO */}

      <section className="occasions-hero">
        <div className="occasions-hero-image" />
        <div className="occasions-hero-overlay" />

        <div className="occasions-hero-content">
          <span className="section-label">
            EVERY MOMENT DESERVES TO BE CELEBRATED
          </span>

          <h1>
            Moments worth
            <br />
            <em>remembering.</em>
          </h1>

          <p>
            From intimate romantic evenings to beautiful celebrations with your
            favourite people, we'll make every occasion special.
          </p>

          <a href="#occasion-collection" className="primary-btn">
            Explore Occasions
            <ArrowRight size={17} />
          </a>
        </div>
      </section>


      {/* INTRO */}

      <section className="occasion-intro section-padding">
        <div className="container">
          <span className="section-label">THE ART OF CELEBRATING</span>

          <h2 className="section-title">
            It's not just an occasion.
            <br />
            <em>It's a memory in the making.</em>
          </h2>

          <p className="section-description">
            Every celebration has its own story. We bring yours to life through
            thoughtful styling, beautiful details and experiences designed
            around you.
          </p>
        </div>
      </section>


      {/* OCCASION GRID */}

      <section
        className="occasion-collection section-padding"
        id="occasion-collection"
      >
        <div className="container">

          <div className="occasion-grid">

            {occasions.map((occasion, index) => (
              <article className="occasion-card" key={occasion.slug}>

                {/* IMAGE */}

                <div className="occasion-card-image">

                  <img
                    src={occasion.image}
                    alt={occasion.title}
                    loading="lazy"
                  />

                  {/* IMAGE NUMBER + EXPLORE ARROW */}

                  <div className="occasion-number">
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <Link
                      to={`/occasions/${occasion.slug}`}
                      className="occasion-arrow"
                      aria-label={`Explore ${occasion.title}`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                    <p className="occasion-title">{occasion.title}</p>
                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>


      {/* ADDITIONAL OCCASIONS */}

      <section className="additional-occasions section-padding">
        <div className="container">

          <div className="additional-inner">

            <div>
              <span className="section-label">
                SOMETHING A LITTLE DIFFERENT?
              </span>

              <h2 className="section-title">
                More reasons
                <br />
                <em>to celebrate.</em>
              </h2>

              <p className="section-description">
                Have something else in mind? We love creating experiences beyond
                the ordinary.
              </p>
            </div>

            <div className="additional-list">

              {additionalOccasions.map((item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                  <ArrowUpRight size={16} />
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>


      {/* PERSONALISATION */}

      <section className="occasion-personalisation section-padding">
        <div className="container personalisation-inner">

          <div className="personalisation-image">
            <img
              src="/images/occasions/personalised-styling.jpg"
              alt="Personalised luxury picnic styling"
              loading="lazy"
            />
          </div>

          <div className="personalisation-content">

            <Sparkles size={25} />

            <span className="section-label">
              YOUR VISION, OUR CREATIVITY
            </span>

            <h2 className="section-title">
              Made personal.
              <br />
              <em>Made yours.</em>
            </h2>

            <p>
              Your celebration should feel like you. From colour palettes and
              fresh florals to personalised signage and curated catering, every
              detail can be tailored to your vision.
            </p>

            <Link to="/contact" className="primary-btn">
              Create Your Experience
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>
      </section>


      {/* CTA */}

      <section className="occasions-cta">
        <div className="container">

          <span className="section-label">
            LET'S CELEBRATE SOMETHING SPECIAL
          </span>

          <h2>
            Have a moment
            <br />
            <em>in mind?</em>
          </h2>

          <p>
            Tell us what you're celebrating. We'll take care of the magic.
          </p>

          <Link to="/contact" className="primary-btn">
            Start Your Enquiry
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
}