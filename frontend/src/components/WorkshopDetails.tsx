import React from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaRegCalendarAlt, FaLaptopCode, FaRupeeSign, FaCalendarCheck } from 'react-icons/fa';

const WorkshopDetails = () => {
  const details = [
    { icon: <FaUserGraduate className="w-8 h-8 text-primary" />, title: 'Age Group', value: '8–14 Years', bgColor: 'bg-indigo-50' },
    { icon: <FaRegCalendarAlt className="w-8 h-8 text-secondary" />, title: 'Duration', value: '4 Weeks', bgColor: 'bg-sky-50' },
    { icon: <FaLaptopCode className="w-8 h-8 text-emerald-500" />, title: 'Mode', value: 'Online', bgColor: 'bg-emerald-50' },
    { icon: <FaRupeeSign className="w-8 h-8 text-accent" />, title: 'Fee', value: '₹2,999', bgColor: 'bg-orange-50' },
    { icon: <FaCalendarCheck className="w-8 h-8 text-purple-500" />, title: 'Start Date', value: '15 July 2026', bgColor: 'bg-purple-50' },
  ];

  return (
    <section className="py-16 bg-white relative -mt-20 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 rounded-3xl shadow-xl">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {details.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col items-center text-center p-6 rounded-2xl transition-transform hover:-translate-y-2 hover:shadow-md border border-slate-100"
          >
            <div className={`p-4 rounded-full mb-4 ${item.bgColor}`}>
              {item.icon}
            </div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-1">{item.title}</h3>
            <p className="text-lg font-bold text-slate-900">{item.value}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WorkshopDetails;
