import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import './TopDoctors.css';

const doctors = [
    { name: "Dr. Richard James", specialty: "Neurologist", rating: 4.9, location: "New York, USA", img: 11 },
    { name: "Dr. Emily Larson", specialty: "Gynecologist", rating: 4.8, location: "London, UK", img: 5 },
    { name: "Dr. Michael Chen", specialty: "Cardiologist", rating: 5.0, location: "San Francisco, USA", img: 12 },
    { name: "Dr. Sarah Johnson", specialty: "Dermatologist", rating: 4.7, location: "Toronto, CA", img: 9 }
];

const TopDoctors = () => {
    return (
        <section className="doctors-section">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Our Top <span className="text-gradient">Doctors</span>
                    </motion.h2>
                    <p className="section-subtitle">World-class care for everyone. Our health system offers unmatched, expert health care.</p>
                </div>

                <div className="doctors-grid">
                    {doctors.map((doc, index) => (
                        <motion.div
                            key={index}
                            className="doctor-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="doctor-image-container">
                                <img
                                    src={`https://i.pravatar.cc/300?img=${doc.img}`}
                                    alt={doc.name}
                                    className="doctor-image"
                                />
                            </div>
                            <div className="doctor-info">
                                <h3 className="doctor-name">{doc.name}</h3>
                                <p className="doctor-specialty">{doc.specialty}</p>

                                <div className="rating-row">
                                    <Star size={16} className="star-icon" />
                                    <span className="rating-bold">{doc.rating}</span>
                                    <span>(120+ reviews)</span>
                                </div>

                                <div className="doctor-location">
                                    <MapPin size={14} />
                                    {doc.location}
                                </div>

                                <motion.button
                                    className="book-btn"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Book Appointment
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopDoctors;
