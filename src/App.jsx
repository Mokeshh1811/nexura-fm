
import React, { useRef } from 'react';

export default function App() {
  const aboutRef = useRef();
  const servicesRef = useRef();
  const contactRef = useRef();

  const company = {
    name: 'Nexura Facility Management',
    tagline: 'Complete facility solutions for commercial and residential spaces',
    email: 'nexurafms@gmail.com',
    phones: ['+91 63746 77991', '+91 73958 46326'],
    location: 'Chennai, Tamil Nadu'
  };

  return (
    <div>
      {/* HEADER - MATCHING FOOTER */}
      <div style={{ background: '#9A0002', padding: '20px 40px' }}>
        <div className="container header">
          <div className="logo">
            <img src="/images/logo.png" alt="Nexura logo" style={{ filter: 'invert(1) contrast(1.5)', width: '240px', height: 'auto', mixBlendMode: 'screen' }} />
            <div>
              <h2>{company.name}</h2>
              <div style={{ opacity: .85, fontSize: '0.95rem' }}>{company.tagline}</div>
            </div>
          </div>
          <nav className="nav">
            <a onClick={() => aboutRef.current.scrollIntoView({ behavior: 'smooth' })}>About</a>
            <a onClick={() => servicesRef.current.scrollIntoView({ behavior: 'smooth' })}>Services</a>
            <a onClick={() => contactRef.current.scrollIntoView({ behavior: 'smooth' })}>Contact</a>
          </nav>
        </div>
      </div>

      {/* CONTENT STARTS DIRECTLY FROM ABOUT */}
      <main className="container">

        <section ref={aboutRef} style={{ marginTop: 72 }}>
          <div className="glass" style={{ marginBottom: 48, textAlign: 'center' }}>
            <p style={{ fontSize: '1.25rem', color: '#fff', marginBottom: 24 }}>
              Reliable facility management for commercial, residential, healthcare and industrial spaces.
            </p>
            <button className="btn" onClick={() => contactRef.current.scrollIntoView({ behavior: 'smooth' })}>
              Get in Touch
            </button>
          </div>

          <h2 className="section-title">About Us</h2>
          <div className="glass">
            <p>
              Nexura is a Chennai-based facility management company delivering end-to-end solutions that keep your spaces
              safe, clean, and efficient. We serve commercial complexes, IT parks, residential communities, hospitals,
              educational institutions, and industrial facilities with tailored, cost-effective services.
            </p>
            <p>
              Our core offerings include housekeeping and soft services, technical and MEP maintenance, security management,
              pantry and support staff, pest control, façade and horticulture care, waste management, and helpdesk/property support.
            </p>
          </div>
        </section>

        <section ref={servicesRef} style={{ marginTop: 72 }}>
          <h2 className="section-title">Our Services</h2>
          <div className="grid grid-3">
            <div className="glass"><h3>Soft Services</h3><p>Housekeeping, pantry staff, pest control, waste management</p></div>
            <div className="glass"><h3>Technical & MEP</h3><p>Electrical, HVAC, plumbing, STP/WTP maintenance</p></div>
            <div className="glass"><h3>Security & Support</h3><p>Security staff, helpdesk, property support</p></div>
          </div>
        </section>

        <section style={{ marginTop: 72 }}>
          <h2 className="section-title">Why Choose Nexura</h2>
          <div className="grid grid-2">
            <div className="glass">Experienced engineering team with on-ground expertise.</div>
            <div className="glass">Preventive maintenance and safety-first operations.</div>
            <div className="glass">Transparent reporting and compliance focus.</div>
            <div className="glass">Quick turnaround and responsive support.</div>
          </div>
        </section>

        <section style={{ marginTop: 72 }}>
          <h2 className="section-title">Projects</h2>
          <div className="grid grid-3">
            <div className="glass">Residential Tower — MEP O&M</div>
            <div className="glass">Corporate Office Campus — Soft Services</div>
            <div className="glass">Apartment Complex — Landscaping & Pool</div>
          </div>
        </section>

        <section ref={contactRef} style={{ marginTop: 72 }}>
          <h2 className="section-title">Contact Us</h2>
          <div className="glass">
            <form action="https://formspree.io/f/xvzpooer" method="POST">
              <label>Name<input name="name" required /></label>
              <label>Email<input type="email" name="email" required /></label>
              <label>Phone<input name="phone" required /></label>
              <label>Requirement
                <select name="requirement" required>
                  <option value="">Select service</option>
                  <option>Housekeeping & Soft Services</option>
                  <option>Technical / MEP Maintenance</option>
                  <option>Security Management</option>
                  <option>Pest Control & Waste</option>
                  <option>Horticulture & Facade</option>
                </select>
              </label>
              <div style={{ textAlign: 'center', marginTop: '24px' }}><button className="btn" type="submit">Submit</button></div>
            </form>
          </div>

          <div className="glass" style={{ marginTop: 32 }}>
            <h3>Quick Info</h3>
            <p><strong>Email:</strong> {company.email}</p>
            {company.phones.map(p => <p key={p}><strong>Phone:</strong> {p}</p>)}
            <p><strong>Location:</strong> {company.location}</p>
          </div>
        </section>

      </main>

      <footer>
        <div className="container footer-grid">
          <div>
            <h3>{company.name}</h3>
            <p>Chennai-based end-to-end facility management solutions.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p>About</p><p>Services</p><p>Contact</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{company.email}</p>
            {company.phones.map(p => <p key={p}>{p}</p>)}
          </div>
          <div>
            <h4>Social Links</h4>
            <p>
              <a href="https://www.instagram.com/nexura_fms?igsh=MXF0emdoOGNnNndscw%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img src="/images/instagram.svg" width="20" /> Instagram
              </a>
            </p>
            <p>
              <a href="https://www.facebook.com/share/17marczyNa/?mibextid=wwXIfr" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img src="/images/facebook.svg" width="20" /> Facebook
              </a>
            </p>
          </div>
        </div>

      </footer>
    </div>
  );
}
