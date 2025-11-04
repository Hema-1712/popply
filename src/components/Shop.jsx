import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import img1 from '../assets/images/s1.webp';
import img2 from '../assets/images/s2.webp';
import img3 from '../assets/images/s3.webp';
import img4 from '../assets/images/s4.webp';
import img5 from '../assets/images/s5.webp';
import img6 from '../assets/images/s6.webp';
import img7 from '../assets/images/s7.avif';
import img8 from '../assets/images/s8.webp';
import img9 from '../assets/images/s9.webp';
import img10 from '../assets/images/s10.webp';
import img11 from '../assets/images/s11.webp';
import img12 from '../assets/images/s12.webp';
import img13 from '../assets/images/s13.webp';
import img14 from '../assets/images/s14.webp';
import img15 from '../assets/images/s15.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();

    // 🔹 Simulate tracking (replace with API call later)
    if (orderId === "12345" && email === "test@example.com") {
      setStatus({
        stage: "Out for Delivery",
        eta: "Expected delivery: Tomorrow",
      });
    } else {
      setStatus({
        stage: "Order Not Found",
        eta: "Please check your Order ID or Email.",
      });
    }
  };
 

   const steps = [
    { icon: "🛒", title: "Browse & Select", desc: "Pick your favorite party supplies or themes." },
    { icon: "💳", title: "Easy Checkout", desc: "Secure and simple online payment options." },
    { icon: "🚚", title: "Fast Delivery", desc: "Get everything delivered right to your door." },
  ];



  const products = [
    { id: 1, name: "Bride to be return gift", price: 629.99, img: img1 },
        { id: 1, name: "Bride to be box packs", price: 419.99, img: img2},
    { id: 1, name: "Invite cards", price: 439.99, img: img3 },
    { id: 1, name: "Bride to be tags", price: 219.99, img: img4 },
    { id: 1, name: "Bride to be hand tags", price: 299.99, img: img5 },
    { id: 1, name: "Bride to be stencils", price: 199.99, img: img6 },
    { id: 1, name: "Bride to be eye masks", price: 229.99, img: img7 },
    { id: 1, name: "Aeroplane Theme Mini Magnetic Return Gift Pack", price: 389.99, img: img8 },
    { id: 1, name: "Aladdin theme Mini Magnetic Return Gift Pack", price: 629.99, img: img9 },
    { id: 1, name: "Alice in Wonderland theme Mini Magnetic Return Gift Pack", price: 359.99, img: img10 },
    { id: 1, name: "Alvin the Chipmunks theme Mini Magnetic Return Gift Pack", price: 479.99, img: img11 },
    { id: 1, name: "Avengers Theme Mini Magnetic Return Gift Pack", price: 399.99, img: img12 },
    { id: 1, name: "Baby Bus theme Mini Magnetic Return Gift Pack", price: 529.99, img: img13 },
    { id: 1, name: "Barbie theme Mini Magnetic Return Gift Pack", price: 429.99, img: img14 },
    { id: 1, name: "Batman Theme Mini Magnetic Return Gift Pack", price: 399.99, img: img15 },
   
    

  ];

  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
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

  

    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Shop All Party Supplies 🎉</h2>

        {/* Search Bar */}
        <div className="text-center mb-4">
          <input
            type="text"
            className="form-control mx-auto"
            placeholder="Search for products..."
            style={{ maxWidth: "400px" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Product Grid */}
        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div key={p.id} className="col-6 col-md-4 col-lg-3">
                <div className="card h-100 border-0 shadow-sm">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h6 className="fw-bold">{p.name}</h6>
                    <p className="text-muted mb-2">${p.price.toFixed(2)}</p>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-5 text-muted">
              <p>No products found.</p>
            </div>
          )}
        </div>
      </div>
    </section>
 

  

    <section className="py-5 bg-light text-center">
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 className="fw-bold mb-4">Track Your Order 🚚</h2>
        <p className="text-muted mb-4">
          Enter your Order ID and Email to check your order status.
        </p>

        <form onSubmit={handleTrack} className="card shadow-sm p-4 border-0">
          <div className="mb-3 text-start">
            <label htmlFor="orderId" className="form-label fw-semibold">
              Order ID
            </label>
            <input
              type="text"
              id="orderId"
              className="form-control"
              placeholder="Enter your order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 text-start">
            <label htmlFor="email" className="form-label fw-semibold">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-bold">
            Track Order
          </button>
        </form>

        {status && (
          <div className="mt-4 p-4 border rounded bg-white shadow-sm">
            <h5 className="fw-bold text-primary">{status.stage}</h5>
            <p className="text-muted">{status.eta}</p>
          </div>
        )}
      </div>
    </section>
  

    <section className="py-5 text-center bg-white mt-5 mb-5">
      <div className="container">
        <h2 className="fw-bold mb-5">How It Works</h2>
        <div className="row g-4">
          {steps.map((s, i) => (
            <div className="col-md-4" key={i}>
              <div className="p-4 border rounded h-100 shadow-sm">
                <div className="fs-1 mb-3">{s.icon}</div>
                <h5 className="fw-bold">{s.title}</h5>
                <p className="text-muted">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

   
    <section className="py-5 text-center bg-warning text-white">
      <div className="container">
        <h2 className="fw-bold mb-3">Stay in the Loop 🎁</h2>
        <p className="mb-4">
          Subscribe for party tips, new arrivals, and exclusive discounts!
        </p>
        <form className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="col-auto">
            <button type="submit" className="btn btn-light fw-bold">
              Subscribe
            </button>
          </div>
        </form>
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
  
  export default Shop;
  