import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary block mb-4">
              RoboKids
            </span>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              Empowering the next generation with future-ready skills in Artificial Intelligence and Robotics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaFacebook size={20}/></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaTwitter size={20}/></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaInstagram size={20}/></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaLinkedin size={20}/></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#overview" className="hover:text-primary transition-colors">Overview</a></li>
              <li><a href="#curriculum" className="hover:text-primary transition-colors">Curriculum</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#register" className="hover:text-primary transition-colors">Enroll Now</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>support@robokids.edu</li>
              <li>+91 98765 43210</li>
              <li>123 Innovation Park,<br/>Tech City, 400001</li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} RoboKids Education. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
