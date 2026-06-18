import React from 'react';
import { motion } from 'framer-motion';

const Curriculum = () => {
  const weeks = [
    { num: 1, title: 'Introduction to AI', desc: 'Understanding what AI is, how it works, and exploring real-world applications.' },
    { num: 2, title: 'Robotics Basics', desc: 'Learning about sensors, motors, and the core components of modern robots.' },
    { num: 3, title: 'Coding and Automation', desc: 'Writing first lines of code to control simple virtual robotic models.' },
    { num: 4, title: 'Final Project and Showcase', desc: 'Building a mini-project and presenting it to parents and peers.' },
  ];

  return (
    <section id="curriculum" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-2">Roadmap</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Workshop Curriculum</h3>
          <p className="text-slate-400">A structured 4-week journey from basics to building your own project.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-slate-800 transform md:-translate-x-1/2"></div>
          
          <div className="space-y-12">
            {weeks.map((week, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-slate-900 border-4 border-primary transform -translate-x-3.5 md:-translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                </div>
                
                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl hover:bg-slate-800 transition-colors group">
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary-light text-sm font-bold rounded-full mb-3 text-indigo-300">
                      Week {week.num}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">{week.title}</h4>
                    <p className="text-slate-400 leading-relaxed">{week.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
