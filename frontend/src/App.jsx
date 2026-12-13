import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartPulse,
  Menu,
  ShieldCheck,
  Clock,
  Star,
  Stethoscope,
  Activity,
  Heart,
  Baby,
  Microscope,
  Pill,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [appointmentMessage, setAppointmentMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [contactMessage, setContactMessage] = useState("");
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);

  // APPOINTMENT FORM
  const handleAppointmentSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setAppointmentMessage("");

    const formData = new FormData(e.target);

    const appointmentData = {
      patient_name: formData.get("patient_name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      service: formData.get("service"),
      appointment_date: formData.get("appointment_date"),
      message: formData.get("message")
    };

    try {
      const response = await fetch("https://carenova-backend-fblu.onrender.com/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(appointmentData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Appointment submission failed");
      }

      setAppointmentMessage("Appointment request submitted successfully!");
      e.target.reset();

    } catch (error) {
      setAppointmentMessage(
        error.message || "Unable to submit your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // CONTACT FORM
  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setIsContactSubmitting(true);
    setContactMessage("");

    const formData = new FormData(e.target);

    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    try {
      const response = await fetch("https://carenova-backend-fblu.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contactData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Message submission failed");
      }

      setContactMessage("Your message has been sent successfully!");
      e.target.reset();

    } catch (error) {
      setContactMessage(
        error.message || "Unable to send your message. Please try again."
      );
    } finally {
      setIsContactSubmitting(false);
    }
  };

  return (
    <div className="website">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          <HeartPulse size={30} />
          <span>CareNova<span className="logo-dot">.</span></span>
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#doctor">Our Doctor</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#appointment" className="nav-button">
          Book Appointment <ArrowRight size={17} />
        </a>

        <Menu
          className="mobile-menu"
          size={27}
          onClick={() => setMenuOpen(!menuOpen)}
        />

      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="hero-label">
            <span></span> YOUR HEALTH, OUR PRIORITY
          </div>

          <h1>
            Exceptional Care.
            <br />
            <span>Better Living.</span>
          </h1>

          <p>
            Experience compassionate healthcare with expert medical
            professionals and personalised treatment designed around you.
          </p>

          <div className="hero-buttons">

            <a href="#appointment" className="primary-button">
              Book an Appointment <ArrowRight size={18} />
            </a>

            <a href="#about" className="secondary-button">
              Discover More
            </a>

          </div>

          <div className="hero-trust">
            <div><ShieldCheck size={19} /> Trusted Healthcare</div>
            <div><HeartPulse size={19} /> Patient First</div>
          </div>

        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >

          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85"
            alt="Professional healthcare doctor"
          />

          <div className="image-card">
            <div className="card-icon"><Star size={21} /></div>
            <div>
              <h4>Quality Healthcare</h4>
              <p>Care you can trust</p>
            </div>
          </div>

          <div className="image-decoration"></div>

        </motion.div>

      </section>

      {/* FEATURES */}

      <section className="features">
        <div><ShieldCheck /><span>Trusted Medical Care</span></div>
        <div><HeartPulse /><span>Patient-Centred Approach</span></div>
        <div><Clock /><span>Convenient Appointments</span></div>
      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
            alt="Modern healthcare professionals"
          />

          <div className="about-badge">
            <HeartPulse size={25} />
            <div>
              <h3>Care With Compassion</h3>
              <p>Your health matters to us</p>
            </div>
          </div>

        </div>

        <div className="about-content">

          <span className="section-label">ABOUT CARENOVA</span>

          <h2>
            Healthcare That
            <br />
            Puts <span>You First.</span>
          </h2>

          <p>
            At CareNova Clinic, we believe everyone deserves quality
            healthcare with compassion and respect. Our goal is to make
            every patient feel comfortable, supported and cared for.
          </p>

          <div className="about-points">

            <div>
              <ShieldCheck />
              <div>
                <h4>Quality Medical Care</h4>
                <p>Committed to professional healthcare standards.</p>
              </div>
            </div>

            <div>
              <HeartPulse />
              <div>
                <h4>Patient-Focused Service</h4>
                <p>We put patient comfort and wellbeing first.</p>
              </div>
            </div>

          </div>

          <a href="#services" className="about-button">
            Explore Our Services <ArrowRight size={18} />
          </a>

        </div>

      </section>

      {/* DOCTOR SECTION */}

      <section className="doctor-section" id="doctor">

        <div className="doctor-heading">
          <span className="section-label">MEET OUR SPECIALIST</span>
          <h2>Dedicated To Your <span>Wellbeing.</span></h2>
          <p>
            Get the care and attention you deserve from a
            healthcare professional who puts patients first.
          </p>
        </div>

        <div className="doctor-card">

          <div className="doctor-photo">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85"
              alt="Doctor at CareNova Clinic"
            />
          </div>

          <div className="doctor-info">

            <span className="doctor-tag">YOUR HEALTHCARE PARTNER</span>
            <h3>Dr. Your Doctor</h3>
            <p className="doctor-role">General Physician</p>

            <p className="doctor-description">
              Committed to providing attentive, compassionate
              healthcare and helping patients make informed
              decisions about their wellbeing.
            </p>

            <div className="doctor-details">
              <div>
                <ShieldCheck />
                <span>Patient-focused care</span>
              </div>

              <div>
                <HeartPulse />
                <span>Compassionate approach</span>
              </div>
            </div>

            <a href="#appointment" className="primary-button">
              Book an Appointment <ArrowRight size={18} />
            </a>

          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}

      <section className="services-section" id="services">

        <div className="services-heading">
          <span className="section-label">OUR SERVICES</span>

          <h2>
            Complete Care For <span>Better Health.</span>
          </h2>

          <p>
            Quality healthcare services designed to support
            your health and wellbeing at every stage of life.
          </p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon"><Stethoscope /></div>
            <h3>General Consultation</h3>
            <p>Professional medical consultations and personalised healthcare guidance.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><Heart /></div>
            <h3>Heart Health</h3>
            <p>Healthcare guidance focused on cardiovascular wellbeing.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><Activity /></div>
            <h3>Health Checkups</h3>
            <p>Routine health assessments to monitor your overall wellbeing.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><Baby /></div>
            <h3>Child Healthcare</h3>
            <p>Thoughtful healthcare support for children's health and development.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><Microscope /></div>
            <h3>Laboratory Services</h3>
            <p>Laboratory testing services to support medical evaluation.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

          <div className="service-card">
            <div className="service-icon"><Pill /></div>
            <h3>Medication Guidance</h3>
            <p>Clear guidance about prescribed medicines and their proper use.</p>
            <a href="#appointment">Book Now <ArrowRight /></a>
          </div>

        </div>

      </section>

      {/* APPOINTMENT SECTION */}

      <section className="appointment-section" id="appointment">

        <div className="appointment-content">

          <span className="section-label">BOOK AN APPOINTMENT</span>

          <h2>
            Your Health Deserves <span>Expert Care.</span>
          </h2>

          <p>
            Schedule your appointment with us.
            Fill in your details and our clinic team
            will contact you to confirm your appointment.
          </p>

          <div className="appointment-info">
            <Clock />
            <span>Our team will contact you after receiving your request.</span>
          </div>

        </div>

        <form className="appointment-form" onSubmit={handleAppointmentSubmit}>

          <h3>Request an Appointment</h3>

          <input
            type="text"
            name="patient_name"
            placeholder="Your Full Name"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            maxLength="10"
            minLength="10"
            title="Please enter a valid 10-digit phone number"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <select name="service" required defaultValue="">
            <option value="" disabled>Select a Service</option>
            <option value="General Consultation">General Consultation</option>
            <option value="Heart Health">Heart Health</option>
            <option value="Health Checkups">Health Checkups</option>
            <option value="Child Healthcare">Child Healthcare</option>
            <option value="Laboratory Services">Laboratory Services</option>
            <option value="Medication Guidance">Medication Guidance</option>
          </select>

          <input
            type="date"
            name="appointment_date"
            min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
              .toISOString()
              .split("T")[0]}
            required
          />

          <textarea
            name="message"
            placeholder="Additional Message (Optional)"
            rows="4"
          ></textarea>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Appointment Request"}
            <ArrowRight />
          </button>

          {appointmentMessage && (
            <p className="appointment-message">{appointmentMessage}</p>
          )}

        </form>

      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">

        <div className="contact-heading">

          <span className="section-label">CONTACT US</span>

          <h2>
            We're Here to <span>Help You.</span>
          </h2>

          <p>
            Have questions or need assistance?
            Get in touch with our clinic team.
          </p>

        </div>

        <div className="contact-container">

          <div className="contact-details">

            <div className="contact-card">
              <h3><MapPin size={20} /> Visit Our Clinic</h3>
              <p>Clinic Address</p>
              <span>25, Medical College Road, Thanjavur, Tamil Nadu</span>
            </div>

            <div className="contact-card">
              <h3><Phone size={20} /> Call Us</h3>
              <p>Phone Number</p>
              <span>+91 98765 43210</span>
            </div>

            <div className="contact-card">
              <h3><Mail size={20} /> Email Us</h3>
              <p>Email Address</p>
              <span>contact@carenova.demo</span>
            </div>

            <div className="contact-card">
              <h3><Clock size={20} /> Working Hours</h3>
              <p>Monday – Saturday</p>
              <span>9:00 AM – 6:00 PM (Sunday Closed)</span>
            </div>

            <div className="map-container">
              <iframe
                src="https://www.google.com/maps?q=Medical%20College%20Road%2C%20Thanjavur&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                title="CareNova Clinic Location"
              ></iframe>
            </div>

          </div>

          {/* GET IN TOUCH FORM */}

          <div className="contact-message">

            <h3>Get in Touch</h3>
            <p>We would be happy to hear from you.</p>

            <form onSubmit={handleContactSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>

              <button type="submit" disabled={isContactSubmitting}>
                {isContactSubmitting ? "Sending..." : "Send Message"}
              </button>

              {contactMessage && (
                <p className="contact-response">
                  {contactMessage}
                </p>
              )}

            </form>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer" id="footer">

        <div className="footer-container">

          <div className="footer-brand">
            <h2><HeartPulse /> CareNova<span>.</span></h2>

            <p>
              Your health is our priority.
              Providing trusted healthcare and
              compassionate medical support.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#doctor">Our Doctor</a>
            <a href="#services">Our Services</a>
            <a href="#appointment">Book Appointment</a>
          </div>

          <div className="footer-links">
            <h3>Contact</h3>
            <p>Clinic Address</p>
            <p>Phone Number</p>
            <p>Email Address</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 CareNova Clinic. All Rights Reserved.</p>
          <p>Designed with care for better health.</p>
        </div>

      </footer>

    </div>
  );
}

export default App;