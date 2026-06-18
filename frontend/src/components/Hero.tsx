import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="overview" className="relative pt-20 pb-32 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-secondary/20 blur-3xl opacity-50 animate-pulse delay-700"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
              <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 text-primary text-sm font-semibold">Age 8-14 Years</span>
              <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-secondary text-sm font-semibold">Online</span>
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-accent text-sm font-semibold">4 Weeks</span>
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-600 text-sm font-semibold">Starts 15 July 2026</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              AI & Robotics <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Summer Workshop
              </span>
            </h1>
            
            <p className="mt-4 text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Introduce your child to Artificial Intelligence, Robotics, Automation and Future Technologies through fun hands-on projects.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a href="#register" className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-accent hover:bg-orange-600 transition-all transform hover:-translate-y-1">
                Enroll Now
              </a>
              <a href="#curriculum" className="inline-flex justify-center items-center px-8 py-3.5 border-2 border-primary text-lg font-medium rounded-full shadow-sm text-primary hover:bg-primary hover:text-white transition-all">
                View Curriculum
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none lg:w-full"
          >
            {/* Using a placeholder for the illustration, ideally we'd generate a cool AI robot image */}
            <div className="relative rounded-2xl shadow-2xl overflow-hidden aspect-w-4 aspect-h-3 sm:aspect-w-16 sm:aspect-h-9 lg:aspect-none bg-gradient-to-tr from-primary to-secondary p-1">
               <div className="bg-white rounded-xl h-full w-full flex items-center justify-center min-h-[300px] sm:min-h-[400px]">
                  <img 
                    src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=800&q=80" 
                    alt="Children learning robotics" 
                    className="object-cover w-full h-full rounded-xl opacity-90 hover:opacity-100 transition-opacity"
                  />
               </div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4"
            >
              <div className="bg-emerald-100 p-2 rounded-full">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Certificate</p>
                <p className="text-xs text-slate-500">Upon Completion</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
