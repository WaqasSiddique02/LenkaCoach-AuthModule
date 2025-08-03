"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import './styles.css';

// Icon components
const CheckIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
)

const PlayIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
      clipRule="evenodd"
    />
  </svg>
)

const ArrowLeftIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
)

const ArrowRightIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
      clipRule="evenodd"
    />
  </svg>
)

const CartIcon = () => (
  <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
)

const UserIcon = () => (
  <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
)

const ArrowIcon = () => (
  <svg width="16" height="16" fill="#ff6b35" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
)

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const testimonials = [
    {
      text: "Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book. It Has Survived Not Only Five Centuries, But Also The Leap Into Electronic Typesetting, Remaining Essentially Unchanged. It Was Popularised In The 1960s With The Release Of Letraset Sheets Containing Lorem Ipsum Passages, And More Recently With Desktop Publishing Software Like Aldus PageMaker Including Versions Of Lorem Ipsum.",
      name: "Wanda",
      title: "School Teacher",
    },
    {
      text: "Amazing transformation journey! The personalized training program helped me achieve goals I never thought possible. The nutrition guidance was spot-on and the support throughout was incredible. I've never felt stronger or more confident in my life.",
      name: "Sarah",
      title: "Marketing Manager",
    },
    {
      text: "Professional, knowledgeable, and truly caring. The workout plans were challenging but achievable, and the results speak for themselves. I've lost 30 pounds and gained so much muscle definition. Highly recommend!",
      name: "Mike",
      title: "Software Engineer",
    },
    {
      text: "The best investment I've made in my health. The combination of strength training and nutrition coaching has completely changed my lifestyle. I feel energized, strong, and confident every single day.",
      name: "Jessica",
      title: "Nurse",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="form-step">
            <h3 className="step-title">Hi, 👋 What's Your Name & Email?</h3>
            <div className="form-grid">
              <input type="text" placeholder="First Name" className="form-input" />
              <input type="text" placeholder="Last Name" className="form-input" />
              <input type="email" placeholder="Email" className="form-input" />
            </div>
          </div>
        )
      case 2:
        return (
          <div className="form-step">
            <h3 className="step-title">What's Your Fitness Goal? 🎯</h3>
            <div className="form-grid-single">
              <div className="radio-group">
                <label className="radio-option">
                  <input type="radio" name="goal" value="weight-loss" />
                  <span className="radio-custom"></span>
                  Weight Loss
                </label>
                <label className="radio-option">
                  <input type="radio" name="goal" value="muscle-gain" />
                  <span className="radio-custom"></span>
                  Muscle Gain
                </label>
                <label className="radio-option">
                  <input type="radio" name="goal" value="general-fitness" />
                  <span className="radio-custom"></span>
                  General Fitness
                </label>
                <label className="radio-option">
                  <input type="radio" name="goal" value="strength-training" />
                  <span className="radio-custom"></span>
                  Strength Training
                </label>
              </div>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="form-step">
            <h3 className="step-title">What's Your Experience Level? 💪</h3>
            <div className="form-grid-single">
              <div className="radio-group">
                <label className="radio-option">
                  <input type="radio" name="experience" value="beginner" />
                  <span className="radio-custom"></span>
                  Beginner (0-1 years)
                </label>
                <label className="radio-option">
                  <input type="radio" name="experience" value="intermediate" />
                  <span className="radio-custom"></span>
                  Intermediate (1-3 years)
                </label>
                <label className="radio-option">
                  <input type="radio" name="experience" value="advanced" />
                  <span className="radio-custom"></span>
                  Advanced (3+ years)
                </label>
              </div>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="form-step">
            <h3 className="step-title">Tell Us More About Yourself 📝</h3>
            <div className="form-grid-single">
              <textarea
                placeholder="Tell us about your current fitness routine, any injuries, or specific requirements..."
                className="form-textarea"
                rows={4}
              />
              <input type="tel" placeholder="Phone Number" className="form-input" />
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="logo">COACH LENKA</div>

        <nav className="nav">
          <Link href="#" className="nav-link">
            Home
          </Link>
          <Link href="#" className="nav-link">
            About
          </Link>
          <div className="nav-dropdown">
            <Link href="#" className="nav-link">
              Services
            </Link>
            <div className="dropdown-content">
              <Link href="#" className="dropdown-item">
                Lenka
              </Link>
              <Link href="#" className="dropdown-item">
                Classes
              </Link>
              <Link href="#" className="dropdown-item">
                Sessions
              </Link>
            </div>
          </div>
          <Link href="#" className="nav-link">
            Contact
          </Link>
        </nav>

        <div className="header-icons">
          <CartIcon />
          <UserIcon />
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="hero-title">
              UNLEASH
              <br />
              YOUR
              <br />
              INNER
              <br />
              STRENGTH 💪
            </h1>
          </div>
          <div className="hero-image">
            <Image src="/images/image 1.png" alt="Fitness model" width={500} height={600} />
            <div className="floating-text floating-text-1">DEDICATION</div>
            <div className="floating-text floating-text-2">TRAINING</div>
            <div className="floating-text floating-text-3">CONSISTENCY</div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="goals">
        <div className="goals-grid">
          <div className="goals-image">
            <div className="goals-image-circle">
              <div className="goals-image-inner">
                <Image src="/images/goal-image.png" alt="Fitness goals" width={400} height={400} />
              </div>
            </div>
          </div>
          <div className="goals-content">
            <h2 className="goals-title">
              Reach your
              <br />
              body <span className="goals-title-accent">goals</span>
            </h2>
            <p className="goals-description">
              Personalized Training & Nutrition Plans
              <br />
              Designed to Perfectly Align with Your Lifestyle,
              <br />
              Fitness Goals, and Daily Routine for Sustainable
              <br />
              Results.
            </p>
            <ul className="goals-list">
              <li className="goals-list-item">
                <div className="goals-check">
                  <CheckIcon />
                </div>
                <span>Certified Personal Trainer</span>
              </li>
              <li className="goals-list-item">
                <div className="goals-check">
                  <CheckIcon />
                </div>
                <span>Customized Workout & Diet Plans</span>
              </li>
              <li className="goals-list-item">
                <div className="goals-check">
                  <CheckIcon />
                </div>
                <span>100+ Client Transformations</span>
              </li>
              <li className="goals-list-item">
                <div className="goals-check">
                  <CheckIcon />
                </div>
                <span>Train Anytime, Anywhere</span>
              </li>
            </ul>
            <button className="btn btn-primary">BOOK A FREE CONSULTATION →</button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-container">
          <div className="about-content">
            <h2 className="about-title">About Me</h2>
            <h3 className="about-subtitle">Hi, I'm Lenka. Your Fitness Coach! 👋</h3>
            <p className="about-description">
              With over 10 years of experience, I specialize in
              <br />
              helping clients achieve their goals through
              <br />
              personalized fitness plans.
            </p>
            <ul className="about-list">
              <li className="about-list-item">
                <div className="about-check">
                  <CheckIcon />
                </div>
                <span>European Certified Personal Trainer / REPS UAE</span>
              </li>
              <li className="about-list-item">
                <div className="about-check">
                  <CheckIcon />
                </div>
                <span>Powerlifter - 52kg IPF</span>
              </li>
              <li className="about-list-item">
                <div className="about-check">
                  <CheckIcon />
                </div>
                <span>Strength Coach</span>
              </li>
            </ul>
          </div>
          <div className="about-image">
            <Image src="/images/aboutme.png" alt="Coach Lenka" width={500} height={600} />
            <div className="decorative-strips">
              <div className="strip">TRAINING</div>
              <div className="strip">CONSISTENCY</div>
              <div className="strip">DEDICATION</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="services-container">
          <h2 className="services-title">
            My <span className="services-title-accent">Services</span>
          </h2>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">
                <Image
                  src="/images/icons/custom meal plan.png"
                  alt="Custom Fitness & Meal Plans"
                  width={60}
                  height={60}
                />
              </div>
              <div className="service-content">
                <h3>
                  Custom Fitness &<br />
                  Meal Plans
                </h3>
              </div>
              <ArrowIcon />
            </div>
            <div className="service-item">
              <div className="service-icon">
                <Image src="/images/icons/home based exercise.png" alt="Home-Based Exercises" width={60} height={60} />
              </div>
              <div className="service-content">
                <h3>
                  Home-Based
                  <br />
                  Exercises
                </h3>
              </div>
              <ArrowIcon />
            </div>
            <div className="service-item">
              <div className="service-icon">
                <Image
                  src="/images/icons/progress tracking icon 1.png"
                  alt="Personalized Progress Tracking"
                  width={60}
                  height={60}
                />
              </div>
              <div className="service-content">
                <h3>
                  Personalized
                  <br />
                  Progress Tracking
                </h3>
              </div>
              <ArrowIcon />
            </div>
            <div className="service-item">
              <div className="service-icon">
                <Image
                  src="/images/icons/meal plans for weight loss.png"
                  alt="Meal Plans For Weight Loss, Muscle Gain"
                  width={60}
                  height={60}
                />
              </div>
              <div className="service-content">
                <h3>
                  Meal Plans For Weight
                  <br />
                  Loss, Muscle Gain
                </h3>
              </div>
              <ArrowIcon />
            </div>
            <div className="service-item">
              <div className="service-icon">
                <Image src="/images/icons/weekly workout plans.png" alt="Weekly Workout Plans" width={60} height={60} />
              </div>
              <div className="service-content">
                <h3>
                  Weekly Workout
                  <br />
                  Plans
                </h3>
              </div>
              <ArrowIcon />
            </div>
            <div className="service-item">
              <div className="service-icon">
                <Image
                  src="/images/icons/healthy eating.png"
                  alt="Easy-To-Follow Healthy Eating Habits"
                  width={60}
                  height={60}
                />
              </div>
              <div className="service-content">
                <h3>
                  Easy-To-Follow
                  <br />
                  Healthy Eating Habits
                </h3>
              </div>
              <ArrowIcon />
            </div>
          </div>
          <div className="services-cta">
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial">
        <div className="testimonial-container">
          <div className="testimonial-image">
            <Image src="/images/testimonals.png" alt="Client testimonial" width={500} height={600} />
            <button className="play-button">
              <PlayIcon />
              <span>Watch Testimonial</span>
            </button>
          </div>
          <div className="testimonial-content">
            <div className="coach-logo">COACH LENKA</div>
            <p className="testimonial-text">{testimonials[currentTestimonial].text}</p>
            <div className="testimonial-author">
              <h4>{testimonials[currentTestimonial].name}</h4>
              <p>{testimonials[currentTestimonial].title}</p>
            </div>
            <div className="testimonial-navigation">
              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <div
                    key={index}
                    className={`dot ${index === currentTestimonial ? "active" : ""}`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
              <div className="testimonial-arrows">
                <button className="arrow-btn" onClick={prevTestimonial}>
                  <ArrowLeftIcon />
                </button>
                <button className="arrow-btn" onClick={nextTestimonial}>
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Orange Divider */}
      <div className="orange-divider"></div>

      {/* Contact Section */}
      <section className="contact">
        <div className="contact-container">
          <div className="contact-top-bar"></div>
          <div className="contact-step">{String(currentStep).padStart(2, "0")}/04</div>
          <h2 className="contact-title">If you're ready to start, get in touch with us! 👇</h2>

          <form className="contact-form">
            {renderStepContent()}

            <div className="form-actions">
              {currentStep > 1 && (
                <button type="button" onClick={prevStep} className="btn btn-secondary">
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={currentStep === totalSteps ? undefined : nextStep}
                className="btn btn-primary"
              >
                {currentStep === totalSteps ? "Submit" : "Next"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">COACH LENKA</div>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  f
                </a>
                <a href="#" className="social-icon">
                  📷
                </a>
                <a href="#" className="social-icon">
                  🎵
                </a>
              </div>
              <div className="newsletter">
                <h4>Subscribe to our newsletter!</h4>
                <div className="newsletter-form">
                  <input type="email" placeholder="Enter Email" className="newsletter-input" />
                  <button className="newsletter-btn">→</button>
                </div>
              </div>
            </div>

            <div className="footer-section">
              <h3>Quick links</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">About Me</a>
                </li>
                <li>
                  <a href="#">Service</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>News</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Fitness Blog</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Fitness Services</h3>
              <ul className="footer-links">
                <li>
                  <a href="#">Book a Free Consultation</a>
                </li>
                <li>
                  <a href="#">Refer a Friend & Earn Rewards</a>
                </li>
                <li>
                  <a href="#">Membership & Pricing</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 SMB DigitalZone. All right reserved</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Legal Notice</a>
              <a href="#">Cookie Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
