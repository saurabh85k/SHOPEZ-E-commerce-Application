import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleUp = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1 }
  };

  const slideInLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  };

  const slideInRight = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  };

  const rotateIn = {
    hidden: { rotate: -180, opacity: 0 },
    visible: { rotate: 0, opacity: 1 }
  };

  const bounce = {
    hidden: { y: 0 },
    visible: {
      y: [0, -20, 0],
      transition: {
        duration: 1,
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };

  const pulse = {
    hidden: { scale: 1 },
    visible: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };

  return (
    <>
      <Header />
      <div style={styles.container}>
        {/* Hero Section with Parallax */}
        <motion.div 
          style={styles.heroSection}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            style={styles.title}
            variants={slideInLeft}
            transition={{ duration: 0.8 }}
          >
            Welcome to{' '}
            <motion.span 
              style={styles.highlight}
              variants={rotateIn}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              MyApp
            </motion.span>
          </motion.h1>
          
          <motion.p 
            style={styles.subtitle}
            variants={slideInRight}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Experience the future of web applications
          </motion.p>
          
          <motion.div
            variants={scaleUp}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/products">
              <motion.button 
                style={styles.ctaButton}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={bounce}
              >
                Get Started
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div 
          style={styles.featuresSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            style={styles.sectionTitle}
            variants={fadeIn}
          >
            Why Choose Us?
          </motion.h2>
          
          <div style={styles.featuresGrid}>
            {/* Feature 1 */}
            <motion.div 
              style={styles.featureCard}
              variants={scaleUp}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                style={styles.featureIcon}
                animate={pulse}
              >
                🚀
              </motion.div>
              <h3 style={styles.featureTitle}>Fast Performance</h3>
              <p style={styles.featureDesc}>Lightning fast loading and smooth animations</p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              style={styles.featureCard}
              variants={scaleUp}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                style={styles.featureIcon}
                animate={{
                  rotate: [0, 360],
                  transition: { duration: 2, repeat: Infinity, ease: "linear" }
                }}
              >
                🔒
              </motion.div>
              <h3 style={styles.featureTitle}>Secure</h3>
              <p style={styles.featureDesc}>Your data is safe with us</p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              style={styles.featureCard}
              variants={scaleUp}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                style={styles.featureIcon}
                animate={{
                  y: [0, -10, 0],
                  transition: { duration: 1.5, repeat: Infinity }
                }}
              >
                📱
              </motion.div>
              <h3 style={styles.featureTitle}>Responsive</h3>
              <p style={styles.featureDesc}>Works perfectly on all devices</p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div 
              style={styles.featureCard}
              variants={scaleUp}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                style={styles.featureIcon}
                animate={{
                  scale: [1, 1.2, 1],
                  transition: { duration: 1, repeat: Infinity }
                }}
              >
                💯
              </motion.div>
              <h3 style={styles.featureTitle}>Reliable</h3>
              <p style={styles.featureDesc}>99.9% uptime guarantee</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          style={styles.statsSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <div style={styles.statsGrid}>
            <motion.div 
              style={styles.statCard}
              variants={scaleUp}
              whileHover={{ scale: 1.1 }}
            >
              <motion.h3 
                style={styles.statNumber}
                initial={{ count: 0 }}
                animate={{ count: 10000 }}
                transition={{ duration: 2 }}
              >
                {new Intl.NumberFormat().format(10000)}+
              </motion.h3>
              <p style={styles.statLabel}>Happy Customers</p>
            </motion.div>

            <motion.div 
              style={styles.statCard}
              variants={scaleUp}
              whileHover={{ scale: 1.1 }}
            >
              <motion.h3 
                style={styles.statNumber}
                animate={{
                  scale: [1, 1.2, 1],
                  transition: { duration: 1, repeat: Infinity }
                }}
              >
                500+
              </motion.h3>
              <p style={styles.statLabel}>Products</p>
            </motion.div>

            <motion.div 
              style={styles.statCard}
              variants={scaleUp}
              whileHover={{ scale: 1.1 }}
            >
              <motion.h3 
                style={styles.statNumber}
                animate={{
                  rotate: [0, 10, -10, 0],
                  transition: { duration: 2, repeat: Infinity }
                }}
              >
                24/7
              </motion.h3>
              <p style={styles.statLabel}>Support</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div 
          style={styles.testimonialsSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 
            style={styles.sectionTitle}
            variants={fadeIn}
          >
            What Our Customers Say
          </motion.h2>
          
          <div style={styles.testimonialsGrid}>
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                style={styles.testimonialCard}
                variants={slideInLeft}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div 
                  style={styles.quoteIcon}
                  animate={{
                    rotate: [0, 10, -10, 0],
                    transition: { duration: 3, repeat: Infinity }
                  }}
                >
                  "
                </motion.div>
                <p style={styles.testimonialText}>
                  Amazing product! The best investment I've made this year.
                </p>
                <div style={styles.testimonialAuthor}>
                  <motion.div 
                    style={styles.authorAvatar}
                    whileHover={{ scale: 1.2 }}
                  >
                    {item}
                  </motion.div>
                  <div>
                    <h4 style={styles.authorName}>John Doe</h4>
                    <p style={styles.authorTitle}>CEO, Company {item}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          style={styles.ctaSection}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <motion.h2 
            style={styles.ctaTitle}
            animate={{
              scale: [1, 1.05, 1],
              transition: { duration: 2, repeat: Infinity }
            }}
          >
            Ready to Get Started?
          </motion.h2>
          
          <motion.p style={styles.ctaText}>
            Join thousands of satisfied customers today
          </motion.p>
          
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/contact">
              <motion.button 
                style={styles.ctaButtonLarge}
                animate={{
                  boxShadow: [
                    "0 5px 15px rgba(0,123,255,0.3)",
                    "0 5px 25px rgba(0,123,255,0.6)",
                    "0 5px 15px rgba(0,123,255,0.3)"
                  ],
                  transition: { duration: 2, repeat: Infinity }
                }}
              >
                Contact Us Now
              </motion.button>
            </Link>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            style={styles.floatingElement1}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              transition: { duration: 5, repeat: Infinity }
            }}
          >
            ⭐
          </motion.div>
          
          <motion.div
            style={styles.floatingElement2}
            animate={{
              y: [0, 30, 0],
              rotate: [0, -180, -360],
              transition: { duration: 6, repeat: Infinity }
            }}
          >
            ✨
          </motion.div>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

// Styles
const styles = {
  container: {
    minHeight: 'calc(100vh - 130px)',
    overflow: 'hidden'
  },
  heroSection: {
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '0 20px'
  },
  title: {
    fontSize: '3.5rem',
    marginBottom: '20px',
    fontWeight: 'bold'
  },
  highlight: {
    color: '#ffd700',
    display: 'inline-block'
  },
  subtitle: {
    fontSize: '1.5rem',
    marginBottom: '30px',
    opacity: 0.9
  },
  ctaButton: {
    padding: '15px 40px',
    fontSize: '1.2rem',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
  },
  featuresSection: {
    padding: '80px 20px',
    backgroundColor: '#f8f9fa'
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '50px',
    color: '#333'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '20px'
  },
  featureTitle: {
    fontSize: '1.3rem',
    marginBottom: '10px',
    color: '#333'
  },
  featureDesc: {
    color: '#666',
    lineHeight: '1.6'
  },
  statsSection: {
    padding: '60px 20px',
    backgroundColor: '#667eea',
    color: 'white'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  statCard: {
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  statLabel: {
    fontSize: '1.1rem',
    opacity: 0.9
  },
  testimonialsSection: {
    padding: '80px 20px',
    backgroundColor: 'white'
  },
  testimonialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  testimonialCard: {
    backgroundColor: '#f8f9fa',
    padding: '30px',
    borderRadius: '15px',
    position: 'relative'
  },
  quoteIcon: {
    fontSize: '4rem',
    color: '#667eea',
    opacity: 0.3,
    position: 'absolute',
    top: '10px',
    left: '20px'
  },
  testimonialText: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#666',
    marginBottom: '20px',
    position: 'relative',
    zIndex: 1
  },
  testimonialAuthor: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  authorAvatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  authorName: {
    fontSize: '1.1rem',
    color: '#333',
    marginBottom: '5px'
  },
  authorTitle: {
    fontSize: '0.9rem',
    color: '#666'
  },
  ctaSection: {
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    color: 'white',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden'
  },
  ctaTitle: {
    fontSize: '3rem',
    marginBottom: '20px'
  },
  ctaText: {
    fontSize: '1.3rem',
    marginBottom: '40px',
    opacity: 0.9
  },
  ctaButtonLarge: {
    padding: '20px 60px',
    fontSize: '1.3rem',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  floatingElement1: {
    position: 'absolute',
    top: '20%',
    left: '10%',
    fontSize: '2rem',
    opacity: 0.3
  },
  floatingElement2: {
    position: 'absolute',
    bottom: '20%',
    right: '10%',
    fontSize: '2rem',
    opacity: 0.3
  }
};

export default Home;