import React from 'react';
import Navbar from '../Navbar/Navbar';
import MobileHeader from '../MobileHeader/MobileHeader';
import MobileNav from '../MobileNav/MobileNav';
import Footer from '../Footer/Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <MobileHeader />
      <Navbar />
      <main className="flex-grow pb-16 md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
};

export default Layout;
