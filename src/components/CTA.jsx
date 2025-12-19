import React from 'react';
import { motion } from 'framer-motion';
import './CTA.css';

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <motion.div
                    className="cta-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, type: "spring" }}
                >
                    {/* Decorative Circles */}
                    <motion.div
                        className="cta-bg-circle"
                        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                    <div className="cta-bg-circle" />
                    <div className="cta-bg-circle" />

                    <div className="cta-content">
                        <motion.h2
                            className="cta-title"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            Your Health, <br />
                            One Click Away
                        </motion.h2>
                        <motion.p
                            className="cta-subtitle"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            Book appointments, get prescriptions, and consult with doctors from the comfort of your home.
                        </motion.p>
                        <motion.button
                            className="btn-white"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            animate={{
                                boxShadow: ["0 0 0 0 rgba(255, 255, 255, 0.7)", "0 0 0 10px rgba(255, 255, 255, 0)"],
                            }}
                            transition={{
                                boxShadow: {
                                    duration: 1.5,
                                    repeat: Infinity,
                                }
                            }}
                        >
                            Get Started Now
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
