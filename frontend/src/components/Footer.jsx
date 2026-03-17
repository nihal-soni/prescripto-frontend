import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-40 bg-gray-50 border-t">

      <div className="container mx-auto px-6 md:px-10 lg:px-20 py-12 grid md:grid-cols-3 gap-10 text-sm">

        {/* BRAND */}
        <div>
          <h1 className="text-2xl font-bold text-primary mb-4 cursor-pointer">
            Medislot
          </h1>

          <p className="text-gray-600 leading-6">
            Medislot helps you find trusted doctors and book appointments
            easily online. We provide a seamless healthcare experience
            anytime anywhere.
          </p>
        </div>

        {/* COMPANY */}
        <div>
          <p className="text-lg font-semibold mb-4">Company</p>

          <ul className="flex flex-col gap-2 text-gray-600">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/services">Services</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <p className="text-lg font-semibold mb-4">Get in Touch</p>

          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91 97551 54207</li>
            <li>support@medislot.com</li>
            <li>Bhopal, Madhya Pradesh</li>
          </ul>
        </div>

      </div>

      <div className="border-t text-center py-6 text-sm text-gray-500">
        © 2026 Medislot. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;