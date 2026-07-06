import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import Mentors from "./components/Mentors";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import "./assets/styles/global.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Navbar onLogin={() => setShowLogin(true)} />
      <Hero />
      <Courses />
      <Mentors />
      <Testimonials />
      <Footer />

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default App;