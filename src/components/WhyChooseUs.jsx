import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Users } from 'lucide-react';
import './WhyChooseUs.css';

const features = [
    {
        icon: <Shield size={28} />,
        title: "Secure Booking",
        description: "Your health data is encrypted and secure. We prioritize your privacy above all else."
    },
    {
        icon: <Users size={28} />,
        title: "Verified Doctors",
        description: "We verify every doctor on our platform to ensure you get the best medical advice."
    },
    {
        icon: <Clock size={28} />,
        title: "24/7 Support",
        description: "Our medical team is available round the clock to assist you with any health concerns."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="why-choose-us">
            <div className="container features-container">

                <div className="why-content">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Why Choose <span className="text-gradient">MediCare?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="section-subtitle mb-12"
                    >
                        We bring the hospital to your home. Experience the future of healthcare today.
                    </motion.p>

                    <div className="feature-list">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="feature-item"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <motion.div
                                    className="feature-icon-box"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 10,
                                        delay: 0.2 + (index * 0.2)
                                    }}
                                >
                                    {feature.icon}
                                </motion.div>
                                <div className="feature-content">
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    className="why-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Doctor holding stethoscope"
                        className="why-image-cover"
                    />

                    {/* Floating badge */}
                    <motion.div
                        className="visual-badge"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: 0.5,
                            type: "spring",
                            bounce: 0.5
                        }}
                    >
                        <div className="badge-icon">
                            <Shield size={20} />
                        </div>
                        <div className="badge-text">
                            <h4>Best Health Service</h4>
                            <p>Awarded #1 in 2024</p>
                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default WhyChooseUs;
