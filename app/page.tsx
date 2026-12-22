
"use client";

import { useState } from "react";
import "./page.css";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const appointment = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      date: formData.get("date"),
      service: formData.get("service"),
    };

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointment),
      });

      const result = await response.json();

      setMessage(result.message);

      if (response.ok) {
        form.reset();
      }
    } catch {
      setMessage("Unable to submit appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header>
        <h1>Health Care Center</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#appointment">Appointment</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Your Health, Our Priority</h2>
        <p>We provide quality healthcare services for everyone.</p>
        <a className="btn" href="#appointment">
          Book Appointment
        </a>
      </section>

      <section id="about">
        <h2>About Us</h2>
        <p>
          Health Care Center provides trusted medical care
          with experienced doctors and modern facilities.
        </p>
      </section>

      <section id="services">
        <h2>Our Services</h2>
        <div className="cards">
          <article>
            <h3>General Checkup</h3>
            <p>Regular health checkups.</p>
          </article>
          <article>
            <h3>Emergency Care</h3>
            <p>Quick medical assistance.</p>
          </article>
          <article>
            <h3>Dental Care</h3>
            <p>Complete dental services.</p>
          </article>
          <article>
            <h3>Heart Care</h3>
            <p>Heart health consultation.</p>
          </article>
        </div>
      </section>

      <section id="doctors">
        <h2>Our Doctors</h2>
        <div className="cards">
          <article>
            <h3>Dr. Ravi</h3>
            <p>General Physician</p>
          </article>
          <article>
            <h3>Dr. Priya</h3>
            <p>Cardiologist</p>
          </article>
          <article>
            <h3>Dr. Kumar</h3>
            <p>Dentist</p>
          </article>
        </div>
      </section>

      <section id="appointment">
        <h2>Book an Appointment</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            required
          />

          <input
            name="date"
            type="date"
            required
          />

          <select name="service" required defaultValue="">
            <option value="" disabled>
              Select Service
            </option>
            <option>General Checkup</option>
            <option>Dental Care</option>
            <option>Heart Care</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Appointment"}
          </button>
        </form>

        {message && <p className="success">{message}</p>}
      </section>

      <section id="contact">
        <h2>Contact Us</h2>
        <p>Email: healthcare@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Address: Kakinada, Andhra Pradesh</p>
      </section>

      <footer>
        <p>
          © {new Date().getFullYear()} Health Care Center.
          All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
