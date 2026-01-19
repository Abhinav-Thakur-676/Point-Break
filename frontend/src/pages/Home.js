import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="home-content">
        <h1>Welcome to The Point Break</h1>
        <p>Explore destinations, book hotels, and rent vehicles easily.</p>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
