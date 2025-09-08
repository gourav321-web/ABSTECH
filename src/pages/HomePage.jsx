import React from 'react';
import './HomePage.css';

const HomePage = () => (
  <div className="homepage">
    {/* Navbar */}
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/public/logo.png" alt="Absit Logo" /> <span style={{fontWeight:'bold',color:'#ff6600'}}>AbsIT</span>
      </div>
      <ul className="navbar-links">
        <li>Home</li>
        <li>About Us</li>
        <li>Our Services</li>
        <li>Products</li>
        <li>Industries</li>
        <li>Terms of Use</li>
        <li>Contact Us</li>
      </ul>
    </nav>

    {/* Hero Section */}
    <section className="hero-section" style={{backgroundImage: "url('/public/hero-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="hero-content">
        <h1 style={{fontSize:'3rem',fontWeight:'bold',textShadow:'2px 2px 8px #222'}}>A Virtual Robot To Scale Up Operations</h1>
        <p style={{fontSize:'1.2rem',maxWidth:'600px',margin:'0 auto 30px auto'}}>Absolute SMSing suite from the Absit is an initiative in upgrading the messaging world with the fastest and easy to use messaging features. Absolute SMSing offers the finest and effective messaging service via its Bulk SMSing.</p>
        <button className="btn-primary">Read More</button>
      </div>
    </section>

    {/* About Section */}
    <section className="about-section" style={{backgroundImage: "url('/public/about-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="about-content" style={{background:'rgba(255,255,255,0.85)',padding:'40px',borderRadius:'12px',maxWidth:'800px',margin:'0 auto'}}>
        <h2 style={{fontWeight:'bold',fontSize:'2.2rem'}}>About Absit</h2>
        <p style={{fontSize:'1.1rem'}}>A growing software company headquartered in Indore has helped people and businesses realise their objectives cost-effectively. Its innovations in security systems, architectural products and web applications have set the standards for excellence for small firms and companies in these markets. In the year 2003, we started as an educational institution providing coaching for computer science and Java technologies.</p>
        <button className="btn-primary">Read More</button>
      </div>
    </section>

    {/* What Makes Us Better Section */}
    <section className="better-section">
      <h2 style={{fontWeight:'bold',fontSize:'2rem'}}>What makes us better company in our field?</h2>
      <p style={{fontSize:'1.1rem'}}>Absit is conducting research on Gamification, i.e. Implementation of game design elements in real-world contexts for non-gaming purposes, is to foster human motivation and performance in regard to a given activity.</p>
      <div className="video-cards">
        <div className="video-card">
          <iframe src="https://www.youtube.com/embed/1Q8fG0TtVAY" title="High Tech Digital Dining" allowFullScreen></iframe>
          <span>High Tech Digital Dining</span>
        </div>
        <div className="video-card">
          <iframe src="https://www.youtube.com/embed/2Vv-BfVoq4g" title="Msg Bar" allowFullScreen></iframe>
          <span>Msg Bar.</span>
        </div>
        <div className="video-card">
          <iframe src="https://www.youtube.com/embed/3JZ_D3ELwOQ" title="Absolute SMSing" allowFullScreen></iframe>
          <span>Absolute SMSing</span>
        </div>
      </div>
    </section>

    {/* Products Section */}
    <section className="products-section">
      <h2 style={{fontWeight:'bold',fontSize:'2rem'}}>Absit Products</h2>
      <div className="product-cards">
        <div className="product-card">
          <span role="img" aria-label="dining" style={{fontSize:'2rem',marginBottom:'10px'}}>🍽️</span>
          <h3>High Tech Digital Dining</h3>
          <p>Hi-Tech Digital Dining the name says it all, a sophisticated system by AbsIT with forward-looking design, clever features.</p>
        </div>
        <div className="product-card">
          <span role="img" aria-label="cadmax" style={{fontSize:'2rem',marginBottom:'10px'}}>📐</span>
          <h3>CadMAX Tutorial</h3>
          <p>Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers.</p>
        </div>
        <div className="product-card">
          <span role="img" aria-label="cadmax-hindi" style={{fontSize:'2rem',marginBottom:'10px'}}>📝</span>
          <h3>CadMAX Tutorial [Hindi]</h3>
          <p>कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर की प्रायोगिक उपयोगिता के साथ व्यापक विशेषज्ञता उपलब्ध कराते हैं।</p>
        </div>
        <div className="product-card">
          <span role="img" aria-label="rendering" style={{fontSize:'2rem',marginBottom:'10px'}}>🖥️</span>
          <h3>Rendering Engine 2010</h3>
          <p>Rendering Engine is a plug-in software that can be additively used with 3D max, the product superior look and feel affect to the 3D renderings.</p>
        </div>
        <div className="product-card">
          <span role="img" aria-label="archstudio" style={{fontSize:'2rem',marginBottom:'10px'}}>🏛️</span>
          <h3>Arch Studio</h3>
          <p>We got you covered with Arch Studio 2 DVD's library enthused with the archetype collection for the architectural sector.</p>
        </div>
        <div className="product-card">
          <span role="img" aria-label="architects" style={{fontSize:'2rem',marginBottom:'10px'}}>🎨</span>
          <h3>Best of Architects</h3>
          <p>Is the first of its-kind product, providing innumerous ideas, concepts and opportunities world of design coupled and limited only by your imagination.</p>
        </div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="stats-section">
      <div className="stats-cards">
        <div className="stat-card"><h3>250</h3><span>Cups Of Coffee</span></div>
        <div className="stat-card"><h3>28</h3><span>Awards Won</span></div>
        <div className="stat-card"><h3>85</h3><span>Satisfied Clients</span></div>
        <div className="stat-card"><h3>235</h3><span>Projects Finished</span></div>
      </div>
    </section>

    {/* Industries Section */}
    <section className="industries-section">
      <h2 style={{fontWeight:'bold',fontSize:'2rem'}}>Our Industries</h2>
      <div className="industry-cards">
        <div className="industry-card">
          <span role="img" aria-label="education" style={{fontSize:'2rem',marginBottom:'10px'}}>🎓</span>
          <h3>Education</h3>
          <p>Education gives us the knowledge of the world around us. It develops in us a perspective of looking at life.</p>
        </div>
        <div className="industry-card">
          <span role="img" aria-label="architecture" style={{fontSize:'2rem',marginBottom:'10px'}}>🏢</span>
          <h3>Architecture</h3>
          <p>As a process, architecture is the activity of designing and constructing buildings and other physical structures.</p>
        </div>
        <div className="industry-card">
          <span role="img" aria-label="marketing" style={{fontSize:'2rem',marginBottom:'10px'}}>💼</span>
          <h3>Marketing</h3>
          <p>Marketing is the activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings.</p>
        </div>
        <div className="industry-card">
          <span role="img" aria-label="hospitality" style={{fontSize:'2rem',marginBottom:'10px'}}>🍽️</span>
          <h3>Hospitality</h3>
          <p>Technological advancement in hospitality is moving nearly at the speed of light. Digital menus for palm devices.</p>
        </div>
      </div>
    </section>

    {/* Culture Section */}
    <section className="culture-section">
      <h2>Our Culture</h2>
      <p>Every component of the corporate culture needs to underpin what is required from all stakeholders in order to realize the strategic goals. There must be a reinforcing stream of communications. All the actions in the organization need to translate into the cultural realities.</p>
      <button className="btn-primary">Read More</button>
    </section>

    {/* Contact Section */}
    <section className="contact-section">
      <h2>Get in touch</h2>
      <p>Whether one is looking for more support, more opportunity or more reward, Absit is the name you can count on. Employees’ contribution—no matter how small or how big never goes unnoticed. Absit offers opportunities that help the employees vroom ahead in their career.</p>
      <button className="btn-primary">Contact Us</button>
      <div className="partner-logos">
        <img src="/public/spotify.png" alt="Spotify" />
        <img src="/public/envato.png" alt="Envato" />
        <img src="/public/fedex.png" alt="FedEx" />
        <img src="/public/absit.png" alt="Absit" />
      </div>
    </section>

    {/* Footer */}
    <footer className="footer">
      <span>Copyright © 2023 | Powered by Absit software</span>
      <div className="footer-links">
        <a href="#">Legal</a>
        <a href="#">Suggestions</a>
        <a href="#">Terms of use</a>
      </div>
    </footer>
  </div>
);

export default HomePage;
<footer className="footer">
  <div className="container">
    <div className="footer-content">
      <div className="footer-section">
        <h3>About AbsIT</h3>
        <p>AbsIT is a leading software development company...</p>
      </div>
      <div className="footer-section">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className="footer-section">
        <h3>Contact Us</h3>
        <p>Email: info@absit.com</p>
        <p>Phone: +1 234 567 8900</p>
        <p>Address: 123 Tech Street, IT City, 12345</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2023 AbsIT. All rights reserved.</p>
    </div>
  </div>
</footer>