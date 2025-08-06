import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>&copy; {currentYear} ArtFolio. Created by Aayusha Dhungana</p>
    </footer>
  );
}

export default Footer;