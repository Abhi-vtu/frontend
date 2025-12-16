import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- 1. UI COMPONENTS ---
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';

// --- 2. PAGES ---
import Login from './pages/login';
import Register from './pages/register';
import Contact from './pages/contact';
import Tools from './pages/tools';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import CreateBlog from './pages/createBlog';

// --- 3. LANDING PAGE ---
const LandingPage = () => {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <About />
      <CTA />
    </>
  );
};

// --- 4. MAIN APP ---
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-blue-500/30">

        <Navbar />

        <Routes>
          <Route path="/" element={<LandingPage />} />
         
          <Route path="/tools" element={<Tools />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/create-blog" element={<CreateBlog />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
