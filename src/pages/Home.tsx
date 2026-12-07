import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Star,
  Heart,
  Sparkles,
  Flower2,
} from "lucide-react";

import "./Home.css";

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const experiences = [
  {
    title: "The Intimate",
    subtitle: "For two",
    price: "From $333",
    description:
      "A romantic golden-hour setup for two. Perfect for date nights, anniversaries and unforgettable moments.",
    image: asset("/images/experiences/intimate.jpg"),
    slug: "the-intimate",
    features: [
      "Styled low table & cushions",
      "Candles & styled details",
      "Grazing-ready styling",
    ],
  },
  {
    title: "The Celebration",
    subtitle: "For your favourite people",
    price: "From $444",
    description:
      "An elevated celebration setup for birthdays, gatherings and special occasions with your favourite people.",
    image: asset("/images/experiences/celebration.jpg"),
    slug: "the-celebration",
    features: [
      "Seating & styling for up to 6",
      "Personalised touches",
      "Candles & décor",
    ],
  },
  {
    title: "At-Home Hosting",
    subtitle: "We come to you",
    price: "On enquiry",
    description:
      "Transform your backyard or living space into something beautiful with a completely personalised setup.",
    image: asset("/images/experiences/at-home.JPG"),
    slug: "at-home-hosting",
    features: [
      "Backyard or indoor styling",
      "Complete setup & pack-down",
      "Customisable add-ons",
    ],
  },
];

const occasions = [
  {
    title: "Proposals",
    image: asset("/images/occasions/proposal.jpg"),
  },
  {
    title: "Birthdays",
    image: asset("/images/occasions/birthday.jpg"),
  },
  {
    title: "Anniversaries",
    image: asset("/images/occasions/anniversary.jpg"),
  },
  {
    title: "Baby Showers",
    image: asset("/images/occasions/baby-shower.jpg"),
  },
];

const gallery = [
  asset("/images/gallery/g1.JPG"),
  asset("/images/gallery/g2.jpg"),
  asset("/images/gallery/g3.jpg"),
  asset("/images/gallery/g4.JPG"),
  asset("/images/gallery/g5.jpg"),
  asset("/images/gallery/g6.jpg"),
];

const testimonials = [
  {
    name: "Dan Mckeown",
    review:
      "Despite all kinds of weather and admin issues, she pulled through. I cannot speak highly enough of Dipali and her commitment to making the proposal a success. Despite all kinds of weather and admin issues, she pulled through. The set up was also beautiful.",
  },
  {
    name: "Timothy Wong",
    review:
      "Well organised, quiet luxury. One of the most fantastic and memory making experiences ever. Well organised, quiet luxury, everything went so from planning to delivery. Thanks for making these memories for me!",
  },
  {
    name: "Chris Gunn",
    review:
      "Her attention to detail really stood out. I had a wonderful experience with Harmony Moments. Dipali was incredibly warm, thoughtful and easy to deal with from start to finish. Her attention to detail really stood out and you can genuinely see the care and passion she puts into creating a memorable experience. Everything was beautifully organised and effortless. I would happily recommend Dipali and Harmony Moments to anyone looking to create something special.",
  },
];

const faqs = [
  {
    question: "How much does a picnic cost?",
    answer:
      "The Intimate experience starts from $333, while The Celebration starts from $444. At-Home Hosting is quoted individually. Optional additions such as catering, florals, cakes and custom signage can also be arranged.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking 1–2 weeks ahead, especially for weekends and sunset times. Shorter notice may also be possible depending on availability.",
  },
  {
    question: "What is included in a setup?",
    answer:
      "Every experience includes a beautifully styled low table, cushions, candles and decorative details. Setup and pack-down are taken care of for you.",
  },
  {
    question: "Do you provide food or catering?",
    answer:
      "You can bring your own food, which can be arranged beautifully at the location.",
  },
  {
    question: "Where do you provide your services?",
    answer:
      "Harmony Moments provides styling across Greater Sydney, including parks, gardens, waterfront locations and private homes.",
  },
  {
    question: "What happens if it rains?",
    answer:
      "If the weather turns, we will work with you to reschedule or explore an alternative covered or at-home location.",
  },
];

function Home() {
  const [activeReview, setActiveReview] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="home-page">
      {/* ANNOUNCEMENT BAR */}

      <div className="announcement-bar">
        <span>Creating beautiful moments across Sydney</span>

        <Link to="/contact">
          Enquire Now <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-image" />

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-eyebrow">
            LUXURY PICNIC & CELEBRATION STYLING
          </span>

          <h1>
            Beautiful moments,
            <br />
            <em>beautifully styled.</em>
          </h1>

          <p>
            Thoughtfully curated picnics and celebrations designed to turn your
            special moments into unforgettable memories.
          </p>

          <div className="hero-buttons">
            <Link to="/experiences" className="hero-primary-btn">
              Explore Experiences
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/contact" className="hero-secondary-btn">
              Plan Your Celebration
            </Link>
          </div>

          <div className="hero-location">
            <span />
            SYDNEY, AUSTRALIA
          </div>
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div />
        </div>
      </section>

      {/* BRAND INTRODUCTION */}

      <section className="intro-section section-padding">
        <div className="intro-grid container">
          <div className="intro-image-wrap">
            <img
              src="/images/experiences/intimate.jpg"
              alt="Beautifully styled romantic picnic"
              className="intro-image"
            />

            <div className="intro-image-caption">
              <Sparkles size={16} />
              Every detail, thoughtfully curated
            </div>
          </div>

          <div className="intro-content">
            <span className="section-label">THE ART OF CELEBRATING</span>

            <h2 className="section-title">
              More than just a picnic.
              <br />
              <em>A moment worth remembering.</em>
            </h2>

            <p>
              At Harmony Moments, we believe that life's most meaningful
              occasions deserve something extraordinary.
            </p>

            <p>
              From intimate date nights to beautiful celebrations with your
              favourite people, we take care of every little detail so you can
              simply arrive, relax and enjoy.
            </p>

            <Link to="/about" className="text-link">
              Discover Our Story
              <ArrowRight size={17} />
            </Link>

            <div className="intro-decoration">H</div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}

      <section className="experiences-section section-padding">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">SOMETHING FOR EVERY OCCASION</span>

            <h2 className="section-title">Our Experiences</h2>

            <p className="section-description">
              Three beautiful ways to celebrate. Each experience is thoughtfully
              styled and tailored to you.
            </p>
          </div>

          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <article className="experience-card" key={experience.slug}>
                <div className="experience-image-wrap">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="experience-image"
                  />

                  <span className="experience-number">0{index + 1}</span>

                  <Link
                    to={`/experiences/${experience.slug}`}
                    className="experience-arrow"
                    aria-label={`Explore ${experience.title}`}
                  >
                    <ArrowUpRight size={21} />
                  </Link>
                </div>

                <div className="experience-content">
                  <div className="experience-heading">
                    <div>
                      <span>{experience.subtitle}</span>
                      <h3>{experience.title}</h3>
                    </div>

                    <span className="experience-price">{experience.price}</span>
                  </div>

                  <p>{experience.description}</p>

                  <ul>
                    {experience.features.map((feature) => (
                      <li key={feature}>
                        <Check size={14} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/experiences/${experience.slug}`}
                    className="text-link"
                  >
                    Explore Experience
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="experiences-note">
            <Flower2 size={17} />

            <p>
              Make it yours with personalised catering, fresh florals,
              celebration cakes and more.
            </p>

            <Link to="/contact">Explore Add-ons</Link>
          </div>
        </div>
      </section>

      {/* OCCASIONS */}

      <section className="occasions-section section-padding">
        <div className="container">
          <div className="occasions-heading">
            <div>
              <span className="section-label">FOR THE MOMENTS THAT MATTER</span>

              <h2 className="section-title">
                Perfect for every
                <br />
                <em>little celebration.</em>
              </h2>
            </div>

            {/* <p className="section-description">
              Whether it's a milestone or a spontaneous
              surprise, we'll help you create a setting
              worth remembering.
            </p> */}
          </div>

          <div className="occasion-grid">
            {occasions.map((occasion, index) => (
              <Link
                to="/occasions"
                className={`occasion-card occasion-${index + 1} ${
                  occasion.title === "Birthdays" ? "birthday-card" : ""
                }`}
                key={occasion.title}
              >
                <img
                  src={occasion.image}
                  alt={`${occasion.title} celebration`}
                />

                <div className="occasion-overlay">
                  <span>0{index + 1}</span>

                  <h3>{occasion.title}</h3>

                  <ArrowUpRight size={22} />
                </div>
              </Link>
            ))}
          </div>

          <div className="occasion-bottom">
            <p>Have something different in mind? We'd love to hear about it.</p>

            <Link to="/contact" className="text-link">
              Let's Create Something
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY HARMONY MOMENTS */}

      <section className="why-section section-padding">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">THE HARMONY DIFFERENCE</span>

            <h2 className="section-title">Effortless by design.</h2>

            <p className="section-description">
              Beautiful celebrations shouldn't come with the stress of
              organising them.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">
                <Heart size={25} strokeWidth={1.3} />
              </div>

              <h3>Styled With Love</h3>

              <p>
                Every setup is thoughtfully designed with attention to the
                smallest details.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Sparkles size={25} strokeWidth={1.3} />
              </div>

              <h3>Personalised Experiences</h3>

              <p>
                Your occasion, your preferences, your vision. Every experience
                is unique.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Flower2 size={25} strokeWidth={1.3} />
              </div>

              <h3>Every Detail Taken Care Of</h3>

              <p>
                From styling to setup and pack-down, we handle everything for
                you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="process-section section-padding">
        <div className="container process-grid">
          <div className="process-intro">
            <span className="section-label">SIMPLE. SEAMLESS. SPECIAL.</span>

            <h2 className="section-title">
              Three steps to
              <br />
              <em>something beautiful.</em>
            </h2>

            <p className="section-description">
              We've made celebrating effortless. All you need to do is show up
              and enjoy the moment.
            </p>

            <Link to="/contact" className="primary-btn">
              Start Planning
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="process-steps">
            {[
              {
                number: "01",
                title: "Choose Your Experience",
                description:
                  "Pick the setup that fits your occasion, style and guest count.",
              },
              {
                number: "02",
                title: "Pick Your Date & Spot",
                description: `Tell us when and where in Sydney, and we'll take care of the planning.`,
              },
              {
                number: "03",
                title: "Arrive & Enjoy",
                description:
                  "Everything is beautifully styled before you arrive and packed down afterwards.",
              },
            ].map((step) => (
              <div className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}

      <section className="gallery-section section-padding">
        <div className="container">
          <div className="section-header centered">
            <span className="section-label">A LITTLE LOOK INTO OUR WORLD</span>

            <h2 className="section-title">Moments we've made.</h2>

            <p className="section-description">
              Every setup tells a story. Here's a glimpse of some of ours.
            </p>
          </div>

          <div className="home-gallery">
            {gallery.map((image, index) => (
              <div
                className={`home-gallery-item gallery-item-${index + 1}`}
                key={image}
              >
                <img
                  src={image}
                  alt={`Harmony Moments celebration ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="gallery-footer">
            <Link to="/gallery" className="primary-btn">
              Explore Our Gallery
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}

      <section className="testimonials-section section-padding">
        <div className="container testimonial-container">
          <div className="section-header centered">
            <span className="section-label">WORDS THAT MEAN THE WORLD</span>

            <h2 className="section-title">Kind words from our clients.</h2>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </div>

            <span className="testimonial-quote">"</span>

            <p className="testimonial-review">
              {testimonials[activeReview].review}
            </p>

            <h3>{testimonials[activeReview].name}</h3>

            <span className="testimonial-caption">
              A HAPPY HARMONY MOMENTS CLIENT
            </span>

            <div className="testimonial-controls">
              <button
                onClick={() =>
                  setActiveReview(
                    (activeReview - 1 + testimonials.length) %
                      testimonials.length,
                  )
                }
                aria-label="Previous testimonial"
              >
                ←
              </button>

              <span>
                0{activeReview + 1} / 0{testimonials.length}
              </span>

              <button
                onClick={() =>
                  setActiveReview((activeReview + 1) % testimonials.length)
                }
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}

      <section className="founder-section section-padding">
        <div className="container founder-grid">
          <div className="founder-image-wrap">
            <img
              src="/images/about/founder.webp"
              alt="Dipali, founder of Harmony Moments"
              loading="lazy"
            />

            <span className="founder-image-caption">WITH LOVE, DIPALI</span>
          </div>

          <div className="founder-content">
            <span className="section-label">A PERSONAL TOUCH</span>

            <h2 className="section-title">Hi, I'm Dipali.</h2>

            <p>
              I'm the founder of Harmony Moments, a luxury picnic styling
              service creating beautiful experiences across Sydney.
            </p>

            <p>
              I believe every celebration deserves to feel effortless and
              memorable. From our first conversation to the final pack-down, I
              look after every detail with the same care I'd give my own event.
            </p>

            <blockquote>
              "Your special day isn't just another booking. It's my
              responsibility to make sure everything comes together seamlessly."
            </blockquote>

            <Link to="/about" className="text-link">
              Get To Know Us
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="faq-section section-padding">
        <div className="container faq-grid">
          <div className="faq-intro">
            <span className="section-label">GOOD TO KNOW</span>

            <h2 className="section-title">
              A few things
              <br />
              you might be
              <br />
              <em>wondering.</em>
            </h2>

            <p className="section-description">
              Have another question? We're always happy to help.
            </p>

            <Link to="/contact" className="text-link">
              Ask Us Anything
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.question}>
                <button
                  className="faq-question"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                  aria-expanded={activeFaq === index}
                >
                  <span>{faq.question}</span>

                  <ChevronDown
                    size={19}
                    className={
                      activeFaq === index ? "faq-chevron active" : "faq-chevron"
                    }
                  />
                </button>

                <div
                  className={`faq-answer ${
                    activeFaq === index ? "faq-answer-open" : ""
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="final-cta">
        <div className="final-cta-image" />

        <div className="final-cta-overlay" />

        <div className="final-cta-content">
          <span className="section-label">YOUR MOMENT IS WAITING</span>

          <h2>
            Let's create
            <br />
            something <em>beautiful.</em>
          </h2>

          <p>Tell us what you're celebrating. We'll take care of the rest.</p>

          <Link to="/contact" className="final-cta-btn">
            Plan Your Celebration
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
