import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ShieldCheck, Activity, Star, CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 50,
                damping: 20
            }
        }
    };

    const floatAnimation = {
        y: [0, -15, 0],
        rotate: [0, 1, 0],
        transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    const floatAnimationDelayed = {
        y: [0, 15, 0],
        rotate: [0, -1, 0],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
        }
    };

    return (
        <section className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text-content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="badge">
                        <ShieldCheck size={18} />
                        <span>#1 Trusted Healthcare Platform</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="hero-title">
                        Book <span className="text-gradient">Trusted Doctors</span> <br />
                        Instantly
                    </motion.h1>

                    <motion.p variants={itemVariants} className="hero-text">
                        Fast, secure & certified healthcare. Connect with top specialists, manage prescriptions, and track your health history.
                    </motion.p>

                    <motion.div variants={itemVariants} className="hero-buttons">
                        <motion.button
                            className="btn-primary-lg"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 25px rgba(37, 99, 235, 0.5)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            Book Appointment
                        </motion.button>
                        <motion.button
                            className="btn-secondary-lg"
                            whileHover={{ scale: 1.05, backgroundColor: "var(--surface)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            How it Works
                        </motion.button>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="hero-stats"
                    >
                        <div className="avatar-group">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="avatar">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <p>Trusted by 50,000+ patients</p>
                    </motion.div>
                </motion.div>

                <div className="hero-visual">
                    <motion.div
                        className="hero-circle-bg"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />

                    {/* Main Card */}
                    <motion.div
                        className="glass-card card-main"
                        initial={{ y: 100, opacity: 0, scale: 0.9 }}
                        animate={{ y: "-50%", opacity: 1, scale: 1 }}
                        style={{ top: "50%", left: "50%" }}
                        transition={{
                            duration: 0.8,
                            type: "spring",
                            bounce: 0.4
                        }}
                    >
                        <div className="card-header">
                            <img src="https://i.pravatar.cc/100?img=12" alt="Doctor" className="card-avatar" />
                            <div className="card-info">
                                <h3>Dr. Sarah Smith</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Cardiologist</p>
                                <div className="card-rating">
                                    <Star fill="currentColor" size={12} />
                                    <span>4.9 (2.5k reviews)</span>
                                </div>
                            </div>
                        </div>
                        <div className="card-tags">
                            <span className="tag tag-blue">Heart Surgeon</span>
                            <span className="tag tag-green">Available</span>
                        </div>
                        <button className="card-btn">View Profile</button>
                    </motion.div>

                    {/* Floating Elements */}
                    <motion.div
                        className="glass-card card-float-1"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.6, type: "spring" }}
                    >
                        <motion.div animate={floatAnimation} className="float-content">
                            <div className="icon-box icon-box-red">
                                <Activity size={20} />
                            </div>
                            <div className="float-text">
                                <p>Heart Rate</p>
                                <p>98 bpm</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="glass-card card-float-2"
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.8, type: "spring" }}
                    >
                        <motion.div animate={floatAnimationDelayed} className="float-content">
                            <div className="icon-box icon-box-green">
                                <Calendar size={20} />
                            </div>
                            <div className="float-text">
                                <p>Appointment</p>
                                <p>12th Oct, 09:00</p>
                            </div>
                            <div className="check-circle">
                                <CheckCircle size={12} />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
