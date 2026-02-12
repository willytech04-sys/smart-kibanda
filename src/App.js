import React, { useState } from "react";
import productsData from "./products.json";
import "./App.css";
import { FaShoppingCart, FaSearch, FaGem, FaTshirt, FaHatCowboy, FaShoePrints, FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

function App() {
  const [cart, setCart] = useState([]);
  const [showMenu, setShowMenu] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ brand: "", type: "", gender: "", maxPrice: "" });

  // Add/remove cart
  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));

  // Filter + Search Logic
  const filteredProducts = productsData
    .filter((p) =>
      (filters.brand ? p.brand === filters.brand : true) &&
      (filters.type ? p.type === filters.type : true) &&
      (filters.gender ? p.gender === filters.gender : true) &&
      (filters.maxPrice ? p.price <= Number(filters.maxPrice) : true) &&
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Show limited items unless "See All" is clicked
  const displayedProducts = showAllProducts ? filteredProducts : filteredProducts.slice(0, 6);

  return (
    <div className="App">
      {/* Header */}
      <header>
        <div className="logo"><FaGem /> Smart Kibanda</div>
        <nav className={showMenu ? "active" : ""}>
          <a href="#home"><FaTshirt /> Home</a>
          <div className="dropdown">
            <a href="#products"><FaGem /> Products</a>
            <div className="dropdown-content">
              <a onClick={() => setFilters({ ...filters, type: "Jewelry" })}>Jewelry</a>
              <a onClick={() => setFilters({ ...filters, type: "Clothing" })}>Clothing</a>
              <a onClick={() => setFilters({ ...filters, type: "Shoes" })}>Shoes</a>
              <a onClick={() => setFilters({ ...filters, type: "Accessory" })}>Accessory</a>
            </div>
          </div>
          <a href="#about"><FaHatCowboy /> About</a>
          <a href="#testimonials"><FaShoePrints /> Testimonials</a>
          <a href="#contact"><FaEnvelope /> Contact</a>
          <a href="#cart"><FaShoppingCart /> Cart ({cart.length})</a>
        </nav>
        <div className="hamburger" onClick={() => setShowMenu(!showMenu)}>☰</div>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <h1><FaGem /> Shine Bright with Smart Kibanda</h1>
        <p>Exclusive jewelry & drip for Egerton comrades</p>
      </section>

      {/* Search + Filters */}
      <section className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select onChange={(e) => setFilters({ ...filters, brand: e.target.value })}>
          <option value="">All Brands</option>
          <option value="SmartKibanda">SmartKibanda</option>
          <option value="Urban">Urban</option>
          <option value="Timberland">Timberland</option>
          <option value="Clarks">Clarks</option>
        </select>
        <select onChange={(e) => setFilters({ ...filters, gender: e.target.value })}>
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Unisex">Unisex</option>
        </select>
        <input
          type="number"
          placeholder="Max Price KES"
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />
      </section>

      {/* Products */}
      <section id="products" className="products">
        <h2><FaGem /> Our Top Picks</h2>
        <div className="product-grid">
          {displayedProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.img} alt={product.name} />
              <h3><FaGem /> {product.name}</h3>
              <p>KES {product.price}</p>
              <div className="card-buttons">
                <button onClick={() => addToCart(product)}>Add to Cart</button>
                <button onClick={() => setQuickViewProduct(product)}>Quick View</button>
              </div>
            </div>
          ))}
        </div>
        {!showAllProducts && filteredProducts.length > 6 && (
          <button className="see-all-btn" onClick={() => setShowAllProducts(true)}>See All Products</button>
        )}
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={() => setQuickViewProduct(null)}>&times;</span>
            <img src={quickViewProduct.img} alt={quickViewProduct.name} />
            <h3>{quickViewProduct.name}</h3>
            <p>KES {quickViewProduct.price}</p>
            <button onClick={() => { addToCart(quickViewProduct); setQuickViewProduct(null); }}>
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* Cart */}
      <section id="cart" className="cart">
        <h2><FaShoppingCart /> Your Cart</h2>
        {cart.length === 0 ? <p>Cart is empty.</p> : (
          <>
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>
                  {item.name} - KES {item.price} 
                  <button onClick={() => removeFromCart(idx)}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="payment-options">
              <button className="mpesa-btn">Pay with M-Pesa</button>
              <button className="paypal-btn">Pay with PayPal</button>
              <button className="bank-btn">Bank / Pochi Paybill</button>
            </div>
          </>
        )}
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2><FaHatCowboy /> About Us</h2>
        <p>Smart Kibanda brings you premium jewelry and drip clothes at affordable prices.</p>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <h2><FaShoePrints /> Testimonials</h2>
        <div className="testimonial-cards">
          <div className="testimonial"><p>"Love my new bracelet!"</p><span>- Alice</span></div>
          <div className="testimonial"><p>"Fast delivery and amazing quality."</p><span>- Brian</span></div>
          <div className="testimonial"><p>"Affordable jewelry and drip that looks expensive."</p><span>- Clara</span></div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2><FaEnvelope /> Contact Us</h2>
        <p>Email: contact@smartkibanda.com</p>
        <p>Phone: +254712345678</p>
        <a href="https://wa.me/254746099531"><FaWhatsapp /> Chat on WhatsApp</a>
      </section>

      {/* Footer */}
      <footer>
        &copy; 2026 Smart Kibanda | <a href="#contact">Contact</a> | <a href="#products">Products</a>
      </footer>
    </div>
  );
}

export default App;
