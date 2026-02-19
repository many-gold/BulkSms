import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-2 mt-auto">
      <small>&copy; {new Date().getFullYear()} Bulk SMS App</small>
    </footer>
  );
};

export default Footer;
