import React from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, CheckCircle } from 'lucide-react';
import './HowItWorks.css';

const steps = [
    {
        icon: <Search size={32} />,
        title: "Find Doctor",
        description: "Browse through our extensive list of certified doctors and specialists nearby."
    },
    {
        icon: <Calendar size={32} />,
        title: "Choose Time",
        description: "Select a convenient time slot that matches your schedule."
    },
    {
        icon: <CheckCircle size={32} />,
        title: "Book Instantly",
        description: "Receive instant confirmation and reminders for your appointment."
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works" id="services">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        How it <span className="text-gradient">Works</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="section-subtitle"
                    >
                        3 simple steps to get your health back on track.
                    </motion.p>
                </div>

                <div className="steps-grid">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="step-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="step-number">{index + 1}</div>
                            <motion.div
                                className="step-icon-wrapper"
                                animate={{
                                    rotate: [0, 10, -10, 0],
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    repeatDelay: index * 1, // Stagger animations subtly
                                    ease: "easeInOut"
                                }}
                            >
                                {step.icon}
                            </motion.div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
