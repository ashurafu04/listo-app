import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";
import GeneralForm from "./pages/listing/GeneralForm";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/post-ad" element={<GeneralForm />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
