
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import HealthcareAgent from "./components/HealthcareAgent";
import FeedbackForm from "./components/FeedbackForm";
import "./page.css";

const services = [
  {
    name: "General Medicine",
    description: "Regular health checkups and general medical consultation.",
    icon: "🩺",
  },
  {
    name: "Cardiology",
    description: "Heart health checkups and cardiac consultations.",
    icon: "❤️",
  },
  {
    name: "Dental Care",
    description: "Dental checkups and oral hygiene care.",
    icon: "🦷",
  },
  {
    name: "Dermatology",
    description: "Skin and hair health consultations.",
    icon: "🧴",
  },
  {
    name: "Pediatrics",
    description: "Healthcare support for children.",
    icon: "👶",
  },
  {
    name: "Gynecology",
    description: "Women's health consultations and care.",
    icon: "🌸",
  },
  {
    name: "Emergency Care",
    description: "Urgent medical assistance and emergency support.",
    icon: "🚑",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "General Medicine",
  });

  const [message, setMessage] = useState("");
  const [today, setToday] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const now = new Date();

    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(now.getDate()).padStart(2, "0")}`
    );
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function selectService(serviceName: string) {
    setFormData((prev) => ({
      ...prev,
      service: serviceName,
    }));

    document.getElementById("appointment")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setMessage("Please wait...");

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setMessage("Appointment booked successfully!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          service: "General Medicine",
        });
      } else {
        setMessage(
          result.message || "Booking failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Appointment Error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* HEADER */}
      <header>
        <h1>🏥 Health Care Center</h1>
        <p>Your Health, Our Priority</p>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#appointment">Appointment</a>
          <a href="#contact">Contact</a>
          <a href="/admin/login" className="admin-login-btn">
            Admin Login
          </a>
        </nav>
      </header>

      {/* HOME */}
      <section id="home" className="home">
        <div className="hero-content">
          <div>
            <span className="hero-tag">
              YOUR HEALTH, OUR PRIORITY
            </span>

            <h2>
              Caring For You,
              <span> Every Step Of The Way</span>
            </h2>

            <p>
              Quality healthcare, experienced doctors and compassionate
              care for you and your family. Your health is our first priority.
            </p>

            <div className="hero-buttons">
              <a href="#appointment" className="btn">
                Book Appointment
              </a>

              <a href="#services" className="btn explore-btn">
                Explore Services
              </a>
            </div>

            <div className="hero-highlights">
              <span>✓ Patient-Friendly Care</span>
              <span>✓ Experienced Doctors</span>
            </div>
          </div>

          <div className="hero-image-container">
            <Image
              src="/images/doctor-patient.jpg"
              alt="Doctor caring for a patient"
              width={800}
              height={600}
              priority
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <h2>About Us</h2>

        <p>
          Health Care Center provides quality medical services with
          experienced doctors, modern facilities and patient-friendly care.
          Our goal is to keep every patient healthy and happy.
        </p>

        <div className="about-highlights">
          <div className="card">
            <h3>🏥 Quality Care</h3>
            <p>Patient-focused healthcare services.</p>
          </div>

          <div className="card">
            <h3>👨‍⚕️ Expert Doctors</h3>
            <p>Professional medical guidance and support.</p>
          </div>

          <div className="card">
            <h3>❤️ Patient First</h3>
            <p>Your health and comfort matter to us.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <h2>Our Healthcare Services</h2>

        <p>
          Explore our healthcare services and book your appointment.
        </p>

        <div className="cards">
          {services.map((service) => (
            <div className="card" key={service.name}>
              <h3>
                {service.icon} {service.name}
              </h3>

              <p>{service.description}</p>

              <button
                type="button"
                onClick={() => selectService(service.name)}
              >
                Book This Service
              </button>

              {service.name === "Emergency Care" && (
                <div className="emergency-buttons">
                  <a href="tel:108" className="ambulance-btn">
                    🚑 Call Ambulance 108
                  </a>

                  <a href="tel:112" className="emergency-btn">
                    🚨 Call Emergency 112
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS */}
      <section id="doctors">
        <h2>Meet Our Doctors</h2>

        <p>Our doctors are here to support your health.</p>

        <div className="cards">
          <div className="card">
            <h3>👨‍⚕️ Dr. Ravi</h3>
            <p>General Physician</p>
          </div>

          <div className="card">
            <h3>👩‍⚕️ Dr. Priya</h3>
            <p>Cardiologist</p>
          </div>

          <div className="card">
            <h3>👨‍⚕️ Dr. Kumar</h3>
            <p>Child Specialist</p>
          </div>
        </div>
      </section>

      {/* APPOINTMENT */}
      <section id="appointment">
        <h2>Book an Appointment</h2>

        <p>
          Fill in your details to request a medical appointment.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            {services.map((service) => (
              <option key={service.name} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>

          <button type="submit" disabled={submitting}>
            {submitting ? "Booking..." : "Book Appointment"}
          </button>

          {message && (
            <p
              className={
                message.includes("successfully")
                  ? "success"
                  : "form-message"
              }
              role="status"
            >
              {message}
            </p>
          )}
        </form>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <h2>Contact Us</h2>

        <p>Email: healthcare@example.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Kakinada, Andhra Pradesh, India</p>
      </section>

      {/* SUPABASE PATIENT FEEDBACK */}
      <FeedbackForm />

      {/* FOOTER */}
      <footer>
        <p>© 2026 Health Care Center. All Rights Reserved.</p>
        <p>Designed with ❤️ for better healthcare.</p>
      </footer>

      {/* AI CHATBOT */}
      <HealthcareAgent />
    </>
  );
}
