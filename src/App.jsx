
import React, { useState } from "react";

export default function App() {
  const [bookings, setBookings] = useState([]);

  const [form, setForm] = useState({
    company: "",
    contact: "",
    email: "",
    material: "",
    weight: "",
    container: "20 ft",
    pickup: "",
    destination: "",
    date: "",
    instructions: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newBooking = {
      ...form,
      id: Date.now(),
      status: "Pending"
    };

    setBookings((previous) => [newBooking, ...previous]);

    setMessage("Your transport request has been submitted successfully!");

    setForm({
      company: "",
      contact: "",
      email: "",
      material: "",
      weight: "",
      container: "20 ft",
      pickup: "",
      destination: "",
      date: "",
      instructions: ""
    });
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">C</span>
          CargoConnect
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#booking">Book Transport</a>
          <a href="#requests">My Requests</a>
        </nav>

        <a className="nav-button" href="#booking">
          Get Started
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              BUSINESS-TO-BUSINESS LOGISTICS
            </span>

            <h1>
              Move your goods.
              <br />
              <span>Connect your business.</span>
            </h1>

            <p>
              A simple platform for companies to request
              container truck transportation for industrial
              materials and commercial goods.
            </p>

            <a className="primary-button" href="#booking">
              Book a Container Truck →
            </a>

            <div className="hero-points">
              <span>✓ 20 ft Containers</span>
              <span>✓ 40 ft Containers</span>
              <span>✓ Business Transport</span>
            </div>
          </div>

          <div className="truck-card">
            <div className="truck-label">YOUR LOGISTICS PARTNER</div>
            <div className="truck-emoji">🚛</div>
            <div className="truck-caption">
              Reliable Container Transportation
            </div>
          </div>
        </section>

        <section className="features">
          <div>
            <span className="feature-icon">📦</span>
            <h3>Container Transport</h3>
            <p>Choose 20 ft or 40 ft containers.</p>
          </div>

          <div>
            <span className="feature-icon">🏭</span>
            <h3>Company Bookings</h3>
            <p>Designed for business transportation needs.</p>
          </div>

          <div>
            <span className="feature-icon">📍</span>
            <h3>Route Details</h3>
            <p>Provide pickup and delivery locations.</p>
          </div>
        </section>

        <section className="booking-section" id="booking">
          <div className="section-heading">
            <span className="eyebrow">TRANSPORT REQUEST</span>
            <h2>Book Your Container Transport</h2>
            <p>
              Enter your company and cargo details to submit
              a transportation request.
            </p>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <h3>01. Company Information</h3>

            <div className="form-grid">
              <label>
                Company Name *
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  required
                />
              </label>

              <label>
                Contact Number *
                <input
                  name="contact"
                  type="tel"
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  required
                />
              </label>

              <label className="full-width">
                Email Address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="company@example.com"
                />
              </label>
            </div>

            <div className="form-divider" />

            <h3>02. Cargo Information</h3>

            <div className="form-grid">
              <label>
                Material / Goods Description *
                <input
                  name="material"
                  value={form.material}
                  onChange={handleChange}
                  placeholder="Example: Industrial machinery"
                  required
                />
              </label>

              <label>
                Cargo Weight (Tonnes) *
                <input
                  name="weight"
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={form.weight}
                  onChange={handleChange}
                  placeholder="Enter weight in tonnes"
                  required
                />
              </label>

              <label className="full-width">
                Container Type *
                <select
                  name="container"
                  value={form.container}
                  onChange={handleChange}
                >
                  <option value="20 ft">20 ft Container</option>
                  <option value="40 ft">40 ft Container</option>
                </select>
              </label>
            </div>

            <div className="form-divider" />

            <h3>03. Transportation Details</h3>

            <div className="form-grid">
              <label>
                Pickup Location *
                <input
                  name="pickup"
                  value={form.pickup}
                  onChange={handleChange}
                  placeholder="Enter pickup city / address"
                  required
                />
              </label>

              <label>
                Destination Location *
                <input
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  placeholder="Enter delivery city / address"
                  required
                />
              </label>

              <label className="full-width">
                Preferred Pickup Date *
                <input
                  name="date"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="full-width">
                Additional Instructions
                <textarea
                  name="instructions"
                  value={form.instructions}
                  onChange={handleChange}
                  placeholder="Enter any special transport requirements..."
                  rows="4"
                />
              </label>
            </div>

            <button className="submit-button" type="submit">
              Submit Transport Request →
            </button>

            {message && (
              <p className="success-message" role="status">
                ✓ {message}
              </p>
            )}
          </form>
        </section>

        <section className="requests-section" id="requests">
          <div className="section-heading">
            <span className="eyebrow">BOOKING DASHBOARD</span>
            <h2>Your Transport Requests</h2>
            <p>View the requests submitted during this session.</p>
          </div>

          {bookings.length === 0 ? (
            <div className="empty-state">
              <span>🚚</span>
              <h3>No transport requests yet</h3>
              <p>Your submitted requests will appear here.</p>
            </div>
          ) : (
            <div className="booking-list">
              {bookings.map((booking) => (
                <article className="booking-card" key={booking.id}>
                  <div className="booking-card-top">
                    <h3>{booking.company}</h3>
                    <span className="status">{booking.status}</span>
                  </div>

                  <p>
                    <strong>Material:</strong> {booking.material}
                  </p>
                  <p>
                    <strong>Weight:</strong> {booking.weight} tonnes
                  </p>
                  <p>
                    <strong>Container:</strong> {booking.container}
                  </p>
                  <p>
                    <strong>Route:</strong> {booking.pickup} → {booking.destination}
                  </p>
                  <p>
                    <strong>Pickup date:</strong> {booking.date}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">C</span>
          CargoConnect
        </a>
        <p>Connecting businesses through smarter container transport.</p>
        <small>© 2026 CargoConnect. All rights reserved.</small>
      </footer>
    </div>
  );
}
