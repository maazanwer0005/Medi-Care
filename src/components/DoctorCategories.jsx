import React from 'react';
import { motion } from 'framer-motion';
// Safely import standard icons
import { Heart, Brain, Smile, UserPlus, Bone, Stethoscope, Activity, Eye } from 'lucide-react';
import './DoctorCategories.css';

const categories = [
    { icon: <Heart size={40} />, name: "Cardiologist", count: "120+ Doctors" },
    { icon: <Smile size={40} />, name: "Dentist", count: "200+ Doctors" },
    { icon: <Brain size={40} />, name: "Neurologist", count: "80+ Doctors" },
    { icon: <UserPlus size={40} />, name: "Pediatrician", count: "140+ Doctors" },
    { icon: <Eye size={40} />, name: "Ophthalmologist", count: "60+ Doctors" },
    { icon: <Bone size={40} />, name: "Orthopedic", count: "90+ Doctors" },
    { icon: <Activity size={40} />, name: "General Surgeon", count: "50+ Doctors" },
    { icon: <Stethoscope size={40} />, name: "Primary Care", count: "300+ Doctors" }
];

const DoctorCategories = () => {

    return (
        <section className="categories-section">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Top <span className="text-gradient">Specialities</span>
                    </motion.h2>
                </div>

                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={index}
                            className="category-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
                            whileHover="hover"
                        >
                            <div className="category-icon-wrapper">
                                <motion.div
                                    variants={{
                                        hover: {
                                            rotate: [0, -10, 10, 0],
                                            scale: 1.1,
                                            transition: { duration: 0.5 }
                                        }
                                    }}
                                    className="category-icon"
                                >
                                    {cat.icon}
                                </motion.div>
                            </div>
                            <h3 className="category-name">{cat.name}</h3>
                            <p className="category-count">{cat.count}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DoctorCategories;
