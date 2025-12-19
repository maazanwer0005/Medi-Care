import React, { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion';
import { Stethoscope, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false); // Mobile menu state

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 20);
    });

    const navVariants = {
        hidden: { y: -100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 20,
                mass: 1
            }
        }
    };

    const linkVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: 0.1 + i * 0.1, type: "spring", stiffness: 120 }
        })
    };

    return (
        <motion.nav
            variants={navVariants}
            initial="hidden"
            animate="visible"
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
        >
            <div className="container navbar-container">
                <a href="#" className="logo">
                    <div className="logo-icon">
                        <Stethoscope size={24} />
                    </div>
                    Medi<span>Care</span>
                </a>

                {/* Desktop Nav */}
                <ul className="nav-links">
                    {['Home', 'Find Doctor', 'Services', 'Reviews', 'Contact'].map((item, index) => (
                        <motion.li
                            key={item}
                            custom={index}
                            variants={linkVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="nav-link">
                                {item}
                            </a>
                        </motion.li>
                    ))}
                </ul>

                <div className="nav-actions">
                    <motion.button
                        onClick={toggleTheme}
                        className="theme-toggle"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="nav-btn"
                    >
                        Book Appointment
                    </motion.button>

                    {/* Mobile Menu Toggle */}
                    <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
