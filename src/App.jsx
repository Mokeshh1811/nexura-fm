import React, { useRef, useState } from 'react';

export default function App() {
  const aboutRef = useRef();
  const servicesRef = useRef();
  const contactRef = useRef();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const scrollTo = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    setSidebarOpen(false);
  };

  const company = {
    name: 'Nexura Facility Management',
    tagline: 'Complete facility solutions for commercial and residential spaces',
    email: 'nexurafms@gmail.com',
    phones: ['+91 63746 77991', '+91 73958 46326'],
    location: 'Chennai, Tamil Nadu'
  };

  return (
    <div>

      {/* HEADER */}
      <div style={{ background: '#9A0002', padding: '20px 40px', position: 'relative' }}>
        <div className="container header">

          <div className="logo">
            <img src="/images/logo2.png" alt="Nexura logo" />
            <div>
              <h2>{company.name}</h2>
              <div style={{ opacity: .85, fontSize: '0.95rem' }}>
                {company.tagline}
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="nav desktop-nav">
            <a onClick={() => scrollTo(aboutRef)}>About</a>
            <a onClick={() => scrollTo(servicesRef)}>Services</a>
            <a onClick={() => scrollTo(contactRef)}>Contact</a>
          </nav>

          {/* Hamburger (Mobile Only) */}
          <div className="hamburger" onClick={() => setSidebarOpen(true)}>
            ☰
          </div>
        </div>
      </div>

      {/* MOBILE SIDEBAR */}
      <div className={`mobile-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="close-btn" onClick={() => setSidebarOpen(false)}>✕</div>
        <a onClick={() => scrollTo(aboutRef)}>About</a>
        <a onClick={() => scrollTo(servicesRef)}>Services</a>
        <a onClick={() => scrollTo(contactRef)}>Contact</a>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* MAIN CONTENT */}
      <main className="container">

        {/* ABOUT */}
        <section ref={aboutRef} style={{ marginTop: 72 }}>
          <div className="glass" style={{ marginBottom: 48, textAlign: 'center' }}>
            <p style={{ fontSize: '1.25rem', marginBottom: 24 }}>
              Reliable facility management for commercial, residential, healthcare and industrial spaces.
            </p>
            <button className="btn" onClick={() => scrollTo(contactRef)}>
              Get in Touch
            </button>
          </div>

          <h2 className="section-title">About Us</h2>
          <div className="glass">
            <p>
              Nexura is a Chennai-based facility management company delivering end-to-end solutions
              that keep your spaces safe, clean, and efficient.
            </p>
            <p>
              Our core offerings include housekeeping, MEP maintenance, security,
              pest control, horticulture, and property support.
            </p>
          </div>
        </section>

        {/* SERVICES */}
        <section ref={servicesRef} style={{ marginTop: 72 }}>
          <h2 className="section-title">Our Services</h2>
          <div className="grid grid-3">
            <div className="glass">
              <h3>Soft Services</h3>
              <p>Housekeeping, pantry staff, pest control, waste management</p>
            </div>
            <div className="glass">
              <h3>Technical & MEP</h3>
              <p>Electrical, HVAC, plumbing, STP/WTP maintenance</p>
            </div>
            <div className="glass">
              <h3>Security & Support</h3>
              <p>Security staff, helpdesk, property support</p>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section style={{ marginTop: 72 }}>
          <h2 className="section-title">Why Choose Nexura</h2>
          <div className="grid grid-2">
            <div className="glass">Experienced engineering team with on-ground expertise.</div>
            <div className="glass">Preventive maintenance and safety-first operations.</div>
            <div className="glass">Transparent reporting and compliance focus.</div>
            <div className="glass">Quick turnaround and responsive support.</div>
          </div>
        </section>

        {/* PROJECTS */}
        <section style={{ marginTop: 72 }}>
          <h2 className="section-title">Projects</h2>
          <div className="grid grid-3">
            <div className="glass">Residential Tower — MEP O&M</div>
            <div className="glass">Corporate Office — Soft Services</div>
            <div className="glass">Apartment Complex — Landscaping</div>
          </div>
        </section>

        {/* CONTACT */}
        <section ref={contactRef} style={{ marginTop: 72 }}>
          <h2 className="section-title">Contact Us</h2>

          <div className="glass">
            <form action="https://formspree.io/f/xvzpooer" method="POST">
              <label>Name<input name="name" required /></label>
              <label>Email<input type="email" name="email" required /></label>
              <label>Phone<input name="phone" required /></label>
              <label>
                Requirement
                <select name="requirement" required>
                  <option value="">Select service</option>
                  <option>Housekeeping & Soft Services</option>
                  <option>Technical / MEP Maintenance</option>
                  <option>Security Management</option>
                  <option>Pest Control & Waste</option>
                  <option>Horticulture & Facade</option>
                </select>
              </label>
              <div style={{ textAlign: 'center', marginTop: 24 }}>
                <button className="btn" type="submit">Submit</button>
              </div>
            </form>
          </div>

          <div className="glass" style={{ marginTop: 32 }}>
            <h3>Quick Info</h3>
            <p><strong>Email:</strong> {company.email}</p>
            {company.phones.map(p => (
              <p key={p}><strong>Phone:</strong> {p}</p>
            ))}
            <p><strong>Location:</strong> {company.location}</p>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <div className="container footer-grid">
          <div>
            <h3>{company.name}</h3>
            <p>Chennai-based end-to-end facility management solutions.</p>
          </div>

          <div>
            <h4>Quick Links</h4>

            <p>
              <a onClick={() => scrollTo(aboutRef)} style={{ cursor: 'pointer' }}>
                About
              </a>
            </p>

            <p>
              <a onClick={() => scrollTo(servicesRef)} style={{ cursor: 'pointer' }}>
                Services
              </a>
            </p>

            <p>
              <a onClick={() => scrollTo(contactRef)} style={{ cursor: 'pointer' }}>
                Contact
              </a>
            </p>

          </div>

          <div>
            <h4>Contact</h4>
            <p>{company.email}</p>
            {company.phones.map(p => <p key={p}>{p}</p>)}
          </div>

          <div className="footer-social">
            <h4>Social Links</h4>

            <p>
              <a href="https://www.instagram.com/nexura_fms?igsh=MXF0emdoOGNnNndscw%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="social-link">
                <img src="/images/instagram.svg" width="20" alt="Instagram" />
                Instagram
              </a>
            </p>

            <p>
              <a href="https://www.facebook.com/share/17marczyNa/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                className="social-link">
                <img src="/images/facebook.svg" width="20" alt="Facebook" />
                Facebook
              </a>
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}