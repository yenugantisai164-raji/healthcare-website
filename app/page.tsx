
"use client";

import { useState } from "react";
import "./page.css";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "General Checkup",
  });

  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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

      if (result.success) {
        setMessage("Appointment booked successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          service: "General Checkup",
        });
      } else {
        setMessage(result.message || "Booking failed. Please try again.");
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <header>
        <h1>Health Care Center</h1>
        <p>Your Health, Our Priority</p>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#appointment">Appointment</a>
          <a href="#contact">Contact</a>
          <a href="/admin">Admin</a>
        </nav>
      </header>

      <section id="home" className="home">
        <h2>Welcome to Health Care Center</h2>
        <p>
          Quality healthcare services for you and your family.
        </p>
        <a href="#appointment" className="btn">
          Book Appointment
        </a>
      </section>

      <section id="about">
        <h2>About Us</h2>
        <p>
          Health Care Center provides quality medical services with
          experienced doctors, modern facilities, and patient-friendly care.
          Our goal is to keep every patient healthy and happy.
        </p>
      </section>

      <section id="services">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">
            <h3>General Checkup</h3>
            <p>Regular health checkups and medical consultation.</p>
          </div>

          <div className="card">
            <h3>Emergency Care</h3>
            <p>Immediate medical support for urgent health needs.</p>
          </div>

          <div className="card">
            <h3>Laboratory</h3>
            <p>Basic diagnostic and laboratory services.</p>
          </div>

          <div className="card">
            <h3>Pharmacy</h3>
            <p>Medicines and healthcare guidance.</p>
          </div>
        </div>
      </section>

      <section id="doctors">
        <h2>Our Doctors</h2>

        <div className="cards">
          <div className="card">
            <h3>Dr. Ravi</h3>
            <p>General Physician</p>
          </div>

          <div className="card">
            <h3>Dr. Priya</h3>
            <p>Cardiologist</p>
          </div>

          <div className="card">
            <h3>Dr. Kumar</h3>
            <p>Child Specialist</p>
          </div>
        </div>
      </section>

      <section id="appointment">
        <h2>Book an Appointment</h2>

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
            min={new Date().toISOString().split("T")[0]}
            required
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option>General Checkup</option>
            <option>Emergency Care</option>
            <option>Laboratory</option>
            <option>Pharmacy</option>
          </select>

          <button type="submit">Book Appointment</button>

          {message && <p>{message}</p>}
        </form>
      </section>

      <section id="contact">
        <h2>Contact Us</h2>
        <p>Email: healthcare@example.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Kakinada, Andhra Pradesh, India</p>
      </section>

      <footer>
        <p>
          © 2026 Health Care Center. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}
