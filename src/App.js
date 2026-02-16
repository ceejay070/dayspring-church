import React, { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail, Clock, Users, Heart, BookOpen } from 'lucide-react';
import './App.css';

export default function DayspringWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      {/* Navigation */}
      <nav>
        <div>
          <div className="nav-container">
            {/* Logo */}
            <div className="logo-container">
              <img src={process.env.PUBLIC_URL + "/logo.png"} alt="DIM Logo" />
            </div>

            {/* Desktop Menu */}
            <div className="desktop-menu">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#ministries">Ministries</a>
              <a href="#events">Events</a>
              <a href="#contact">Contact</a>
              <a href="https://your-admin-system.com/login" target="_blank" rel="noopener noreferrer">Login</a>
            </div>

            {/* Mobile menu button */}
            <button className="mobile-menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#ministries">Ministries</a>
            <a href="#events">Events</a>
            <a href="#contact">Contact</a>
            <a href="https://your-admin-system.com/login" target="_blank" rel="noopener noreferrer">Login</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <h1>Welcome to Dayspring International Ministries</h1>
          <p>A Place Where Faith Comes Alive</p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">Join Us This Sunday</a>
            <a href="#donate" className="btn btn-gold">Donate Now</a>
            <a href="#about" className="btn btn-outline">Learn More</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-gray">
        <div className="container">
          <div className="section-title">
            <h2>About Us</h2>
            <div className="section-underline"></div>
          </div>
          <div className="grid grid-2">
            <div className="about-content">
              <h3>Our Mission</h3>
              <p>
                Dayspring International Ministries is dedicated to spreading the Gospel of Jesus Christ 
                and building a community of believers who are committed to living out their faith in practical, 
                impactful ways.
              </p>
              <p>
                We believe in the power of worship, fellowship, and service to transform lives and 
                communities. Our doors are open to all who seek to grow in their relationship with God.
              </p>
              <h3>Our Vision</h3>
              <p>
                To be a beacon of hope and light in our community and beyond, raising disciples who 
                will impact the world for Christ.
              </p>
            </div>
            <div className="values-card">
              <h3>Our Core Values</h3>
              <div className="value-item">
                <Heart size={20} />
                <div>
                  <strong>Love</strong>
                  <p>Showing Christ's love to all</p>
                </div>
              </div>
              <div className="value-item">
                <BookOpen size={20} />
                <div>
                  <strong>Truth</strong>
                  <p>Grounded in God's Word</p>
                </div>
              </div>
              <div className="value-item">
                <Users size={20} />
                <div>
                  <strong>Community</strong>
                  <p>Building authentic relationships</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section id="services" className="section-white">
        <div className="container">
          <div className="section-title">
            <h2>Service Times</h2>
            <div className="section-underline"></div>
          </div>
          <div className="grid grid-3">
            <div className="service-card">
              <Clock size={48} />
              <h3>Sunday Service</h3>
              <p>9:00 AM - 11:30 AM</p>
            </div>
            <div className="service-card">
              <Clock size={48} />
              <h3>Wednesday Bible Study</h3>
              <p>6:00 PM - 8:00 PM</p>
            </div>
            <div className="service-card">
              <Clock size={48} />
              <h3>Friday Prayer Night</h3>
              <p>7:00 PM - 9:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section id="ministries" className="section-gray">
        <div className="container">
          <div className="section-title">
            <h2>Our Ministries</h2>
            <div className="section-underline"></div>
          </div>
          <div className="grid grid-4">
            <div className="ministry-card">
              <Users size={40} />
              <h3>Youth Ministry</h3>
              <p>Empowering the next generation through faith and fellowship</p>
            </div>
            <div className="ministry-card">
              <Heart size={40} />
              <h3>Women's Ministry</h3>
              <p>Building strong women of faith and character</p>
            </div>
            <div className="ministry-card">
              <Users size={40} />
              <h3>Men's Ministry</h3>
              <p>Raising godly men and spiritual leaders</p>
            </div>
            <div className="ministry-card">
              <BookOpen size={40} />
              <h3>Children's Ministry</h3>
              <p>Teaching children the love of Jesus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="section-white">
        <div className="container">
          <div className="section-title">
            <h2>Upcoming Events</h2>
            <div className="section-underline"></div>
          </div>
          <div className="grid grid-3">
            <div className="event-card">
              <div className="event-date">
                <p>15</p>
                <p>March 2024</p>
              </div>
              <h3>Easter Celebration</h3>
              <p>Join us for a special Easter service celebrating the resurrection of our Lord</p>
            </div>
            <div className="event-card">
              <div className="event-date">
                <p>22</p>
                <p>March 2024</p>
              </div>
              <h3>Youth Conference</h3>
              <p>A weekend of worship, teaching, and fellowship for young people</p>
            </div>
            <div className="event-card">
              <div className="event-date">
                <p>05</p>
                <p>April 2024</p>
              </div>
              <h3>Community Outreach</h3>
              <p>Serving our community with love and practical support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="donate" className="donation-section">
        <div className="container">
          <h2>Support Our Ministry</h2>
          <div className="section-underline"></div>
          <p>
            Your generous donations help us spread the Gospel, support our community outreach programs, 
            and maintain our ministries. Every contribution makes a difference in touching lives for Christ.
          </p>
          <div className="donation-cards">
            <div className="donation-card">
              <h3>Ministry Support</h3>
              <p>Fund our ongoing programs and services</p>
            </div>
            <div className="donation-card">
              <h3>Building Fund</h3>
              <p>Help expand our facilities</p>
            </div>
            <div className="donation-card">
              <h3>Mission Outreach</h3>
              <p>Support local and global missions</p>
            </div>
          </div>
          <div className="donation-buttons">
            <a href="https://www.paypal.me/dayspringchurch" target="_blank" rel="noopener noreferrer" className="btn btn-gold">Give Online Now</a>
            <a href="#contact" className="btn btn-white">Other Ways to Give</a>
          </div>
          <p>
            <small>All donations are tax-deductible. For more information, please contact our office.</small>
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-gray">
        <div className="container">
          <div className="section-title">
            <h2>Get In Touch</h2>
            <div className="section-underline"></div>
          </div>
          <div className="grid grid-2">
            <div>
              <h3 className="mb-4">Contact Information</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <MapPin size={24} />
                  <div>
                    <strong>Address</strong>
                    <span>123 Faith Street, Your City, State 12345</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Phone size={24} />
                  <div>
                    <strong>Phone</strong>
                    <span>+1 (234) 567-8900</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail size={24} />
                  <div>
                    <strong>Email</strong>
                    <span>info@dayspringim.org</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <form>
                <div>
                  <label>Name</label>
                  <input type="text" />
                </div>
                <div>
                  <label>Email</label>
                  <input type="email" />
                </div>
                <div>
                  <label>Message</label>
                  <textarea rows="4"></textarea>
                </div>
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <h3>Dayspring International Ministries</h3>
          <p>A Place Where Faith Comes Alive</p>
          <p>© 2026 Dayspring International Ministries. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
