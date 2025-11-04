import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/h1.jpg';
import icon2 from '../assets/images/f1.webp';
import icon3 from '../assets/images/f2.webp';
import icon4 from '../assets/images/f3.avif';
import img1 from '../assets/images/p1.webp';
import img2 from '../assets/images/p2.webp';
import img3 from '../assets/images/p3.webp';
import img4 from '../assets/images/p4.webp';
import img5 from '../assets/images/p5.webp';
import img6 from '../assets/images/p6.webp';
import img7 from '../assets/images/p7.webp';
import img8 from '../assets/images/p8.webp';
import img9 from '../assets/images/p9.webp';

import img10 from '../assets/images/p10.webp';
import img11 from '../assets/images/p11.webp';
import img12 from '../assets/images/p12.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const themes = [
    {
      name: "COCO MELON BOY",
      image:img1,
      border: "#f06292",
    },
    {
      name: "JUNGLE",
      image: img2,
      border: "#e53935",
    },
    {
      name: "BOSS BABY",
      image:img3,
      border: "#43a047",
    },
    {
      name: "MOANA",
      image:img4,
      border: "#1e88e5",
    },
    {
      name: "LION KING",
      image:img5,
      border: "#d32f2f",
    },
    {
      name: "ECANATO",
      image:img6,
      border: "#7e57c2",
    },
       {
      name: "MICKEY MOUSE",
      image:img7,
      border: "#f06292",
    },
    {
      name: "MINION",
      image: img8,
      border: "#e53935",
    },
    {
      name: "FARM",
      image:img9,
      border: "#43a047",
    },
    {
      name: "HELLO KITTY",
      image:img10,
      border: "#1e88e5",
    },
    {
      name: "ALADDIN",
      image:img11,
      border: "#d32f2f",
    },
    {
      name: "PRINCESS",
      image:img12,
      border: "#7e57c2",
    },
  ];
 
 const reviews = [
    { name: "Emily R.", text: "Everything arrived on time and looked amazing! My daughter's birthday was perfect 🎂" },
    { name: "James L.", text: "Great variety and quality — the Avengers set was a hit!" },
    { name: "Sophia M.", text: "Customer support helped me pick decorations for a last-minute party. 5 stars!" },
  ];

    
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

      {/* Hero Section */}
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${icon1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "80vh",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h1 className="display-4 fw-bold">Welcome to Popply 🎉</h1>
          <p className="lead mb-4">
            Your one-stop shop for everything that makes parties unforgettable!
          </p>
          <a href="#shop" className="btn btn-primary btn-lg">
            Shop Now
          </a>
        </div>
      </section>

 

    <section className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold mb-5">Popular Party Themes 🎈</h2>
        <div className="row g-4 justify-content-center">
          {themes.map((theme, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-2">
              <div
                className="theme-circle mx-auto mb-3"
                style={{
                  borderColor: theme.border,
                  backgroundImage: `url(${theme.image})`,
                }}
              ></div>
              <h6 className="fw-bold text-uppercase theme-title">
                {theme.name}
              </h6>
            </div>
          ))}
        </div>
      </div>
    </section>
 

      {/* Categories Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Shop by Category</h2>
            <p className="text-muted">Find the perfect supplies for your celebration</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={icon2}
                  className="card-img-top"
                  alt="Birthday Party"
                />
                <div className="card-body text-center">
                  <h5 className="fw-bold">🎂 Birthdays</h5>
                  <p className="text-muted">Decor, balloons, and fun themes for every age!</p>
                  <a href="#birthdays" className="btn btn-outline-primary">
                    Explore
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={icon3}
                  className="card-img-top"
                  alt="Wedding Decor"
                />
                <div className="card-body text-center">
                  <h5 className="fw-bold">💍 Weddings</h5>
                  <p className="text-muted">Elegant decorations for your special day.</p>
                  <a href="#weddings" className="btn btn-outline-success">
                    Explore
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={icon4}
                  className="card-img-top"
                  alt="Holiday Party"
                />
                <div className="card-body text-center">
                  <h5 className="fw-bold">🎄 Holidays</h5>
                  <p className="text-muted">Festive supplies to light up your holidays!</p>
                  <a href="#holidays" className="btn btn-outline-danger">
                    Explore
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Why Choose Popply?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <h3>🎈 Quality Products</h3>
                <p className="text-muted">
                  We handpick the best supplies so you can party without stress!
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <h3>🚚 Fast Delivery</h3>
                <p className="text-muted">
                  Get your party items delivered quickly and reliably, every time.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <h3>💖 Friendly Support</h3>
                <p className="text-muted">
                  Our team is always ready to help make your celebration perfect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
 
  
<section className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold mb-5">What Our Customers Say 💖</h2>
        <div className="row g-4">
          {reviews.map((r, i) => (
            <div className="col-md-4" key={i}>
              <div className="card shadow-sm border-0 h-100 p-4">
                <p className="fst-italic">“{r.text}”</p>
                <h6 className="fw-bold mt-3 text-primary">— {r.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      {/* CTA Section */}
      <section
        className="text-center text-white py-5"
       
      >
        <div className="bg-warning p-5 rounded">
          <h2 className="fw-bold">Let’s Get the Party Started! 🎉</h2>
          <p className="lead mb-4">
            Browse our collection and plan your perfect event today.
          </p>
          <a href="#shop" className="btn btn-lg btn-primary">
            Start Shopping
          </a>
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
  
  export default Home;
  