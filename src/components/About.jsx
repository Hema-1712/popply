import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/a.avif';
import icon2 from '../assets/images/a1.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



    return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'hotpink' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        POPPLY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919442482810" className="btn btn-success">
            📞 Call Us: +91 9442482810
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div className="container mt-5 mb-5">
   <img
              src={icon1}
              alt="Party decorations"
              className="img-fluid rounded shadow"
            />
</div>
 
    <section className="py-5 bg-light text-dark">
      <div className="container">
        <div className="row align-items-center">
          {/* Image Section */}
          <div className="col-md-5 mb-4 mb-md-0">
            <img
              src={icon2}
              alt="Party decorations"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Text Section */}
          <div className="col-md-7">
            <h2 className="fw-bold mb-3">About Popply🎉</h2>
            <p className="lead">
              At <strong>Popply</strong>, we believe every moment is worth
              celebrating! Whether you’re throwing a birthday, wedding, or
              backyard bash, we’ve got everything you need to make it
              unforgettable.
            </p>
            <p>
              From colorful balloons and themed decorations to elegant tableware
              and party favors, our collection is designed to spark joy and
              creativity. We’re here to help you plan stress-free celebrations
              that bring smiles and lasting memories.
            </p>

            <a href="#shop" className="btn btn-primary me-2">
              Shop Now
            </a>
            <a href="#contact" className="btn btn-outline-secondary">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
 
    <section className="py-5 bg-white text-dark">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Mission & Vision</h2>
          <p className="text-muted">
            Creating joyful celebrations and lasting memories for every occasion.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Mission Card */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="fw-bold text-primary mb-3">🎯 Our Mission</h4>
                <p className="lead">
                  At <strong>PartyPalace</strong>, our mission is to make
                  celebrating effortless, fun, and full of color. We aim to
                  provide high-quality, affordable party supplies that inspire
                  creativity and bring people together.
                </p>
                <p>
                  From birthdays and weddings to holidays and milestones, we’re
                  here to help you craft moments that matter — one balloon, one
                  banner, and one smile at a time.
                </p>
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="fw-bold text-success mb-3">🌟 Our Vision</h4>
                <p className="lead">
                  To be the most loved and trusted destination for party
                  essentials — where creativity meets celebration.
                </p>
                <p>
                  We envision a world where every occasion, big or small, is
                  celebrated with joy, connection, and style. Through innovation
                  and community, we strive to spread happiness one event at a
                  time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


<div className="container-fluid bg-white mt-5 mb-5">
  <h2>OUR STORY</h2>
  <h5 className='mt-5 mb-5'>

 🌟 Celebrations Transformed into Art 🌟<br/>

In the world of party planning, there was a remarkable woman named Jennifer who breathed life into every occasion. She had a vision to create something extraordinary, where every detail, from the font to the color to the text, would be an exquisite expression of joy and love. But Jennifer often faced the challenge of finding the perfect products that matched her vibrant imagination.
<br/>
Determined to bring her dreams to life, Jennifer joined forces with a team of passionate individuals who shared her unwavering commitment to excellence. Chandru, a master of production, took the spark within Jennifer's vision and turned it into dazzling reality. Parthiban, a marketing genius, carefully crafted strategies from scratch, ensuring that Jennifer's creations reached the hearts of those seeking magic. And JC, a true boss in customer care and sales, went above and beyond to provide exceptional service, ensuring that every customer felt valued and cherished.
<br/>
Together, this unstoppable team embarked on a mission to transform celebrations into awe-inspiring works of art. For a decade now, they have co-created tailor-made and personalized parties, leaving a trail of joyful clients in their wake.
<br/>
🎉✨ Let Jennifer and her extraordinary team guide you in hosting and orchestrating a celebration that will forever reside in your heart. ✨🎉
<br/>
  </h5>
</div>
    </section>

    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               POPPLY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> POPPLY &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  