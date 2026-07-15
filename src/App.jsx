import './assets/css/app.css'
import { Routes, Route } from 'react-router'

import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/about.jsx'
import ContactUs from './pages/ContactUs.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'

function App() {
  return (

    <main>
    <div className="app">
      <Navbar />

        <Header />

      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

      {/* <main>
        <Header />

        <section id="home" className="page-section">
          <h2>Home</h2>
          <p>Welcome to Creative Studio.</p>
        </section>

        <section id="about" className="page-section">
          <h2>About Us</h2>
          <p>Information about our company.</p>
        </section>

        <section id="services" className="page-section">
          <h2>Services</h2>
          <p>These are the services we provide.</p>
        </section>

        <section id="contact-us" className="page-section">
          <h2>Contact Us</h2>
          <p>Email: contact@example.com</p>
        </section>
      </main> */}

      <Footer />
    </div>
    </main>
      
  )
}

export default App