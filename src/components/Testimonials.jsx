import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
    {
        name: "Sarah Jenkins",
        role: "Patient",
        img: 20,
        text: "The booking process was incredibly smooth. I found the perfect cardiologist within minutes and got an appointment for the next day."
    },
    {
        name: "Michael Ross",
        role: "Patient",
        img: 32,
        text: "MediCare saved me so much time. No more waiting on hold. The doctors are top-notch and the platform is very user-friendly."
    },
    {
        name: "Emily Blunt",
        role: "Parent",
        img: 44,
        text: "I use this for my whole family. The pediatrician we found is amazing. Highly recommend this service to anyone looking for quality care."
    },
    {
        name: "David Kim",
        role: "Patient",
        img: 12,
        text: "Secure, fast, and reliable. I love the video consultation feature. It makes seeing a doctor so much easier when you're busy."
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials-section">
            <div className="container mb-12 text-center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    What Our <span className="text-gradient">Patients Say</span>
                </motion.h2>
            </div>

            <div className="testimonials-wrapper">
                <motion.div
                    className="marquee-track"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop"
                    }}
                >
                    {[...reviews, ...reviews, ...reviews].map((review, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="testimonial-header">
                                <img
                                    src={`https://i.pravatar.cc/150?img=${review.img}`}
                                    alt={review.name}
                                    className="user-avatar"
                                />
                                <div className="user-info">
                                    <h4>{review.name}</h4>
                                    <p className="user-role">{review.role}</p>
                                </div>
                                <div className="testimonial-stars">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                            </div>
                            <p className="testimonial-text">"{review.text}"</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
