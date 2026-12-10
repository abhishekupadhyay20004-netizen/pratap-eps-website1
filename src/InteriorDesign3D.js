import React, { useState, useEffect } from 'react';

/**
 * Interior Design Studio - 3D Concept Page
 * 
 * This component uses CSS 3D transforms to create a "room" effect.
 * It is mobile-first, responsive, and uses system fonts.
 */

const InteriorDesign3D = () => {
  const [rotation, setRotation] = useState({ x: -10, y: -20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Create a subtle parallax rotation based on mouse movement
      const x = (window.innerHeight / 2 - e.clientY) / 25;
      const y = (e.clientX - window.innerWidth / 2) / 25;
      setRotation({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const styles = {
    container: {
      margin: 0,
      padding: 0,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#f4f4f2',
      color: '#333',
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden',
    },
    header: {
      padding: '2rem',
      textAlign: 'center',
      zIndex: 10,
    },
    title: {
      fontSize: 'clamp(2rem, 8vw, 3.5rem)',
      fontWeight: '300',
      textTransform: 'uppercase',
      letterSpacing: '0.2rem',
      margin: 0,
    },
    subtitle: {
      fontSize: '1rem',
      opacity: 0.7,
      marginTop: '0.5rem',
    },
    scene: {
      perspective: '1200px',
      width: '100%',
      height: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '2rem 0',
    },
    cube: {
      position: 'relative',
      width: '300px',
      height: '300px',
      transformStyle: 'preserve-3d',
      transition: 'transform 0.1s ease-out',
      transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    },
    face: {
      position: 'absolute',
      width: '300px',
      height: '300px',
      border: '1px solid rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.2rem',
      fontWeight: 'bold',
      backfaceVisibility: 'hidden',
    },
    front: { 
      transform: 'translateZ(150px)', 
      backgroundColor: '#fff',
      backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80")',
      backgroundSize: 'cover'
    },
    back: { transform: 'rotateY(180deg) translateZ(150px)', backgroundColor: '#e0e0e0' },
    right: { 
      transform: 'rotateY(90deg) translateZ(150px)', 
      backgroundColor: '#dcdcdc',
      backgroundImage: 'url("https://images.unsplash.com/photo-1616486341351-79b5b528659d?auto=format&fit=crop&w=400&q=80")',
      backgroundSize: 'cover'
    },
    left: { transform: 'rotateY(-90deg) translateZ(150px)', backgroundColor: '#dcdcdc' },
    top: { transform: 'rotateX(90deg) translateZ(150px)', backgroundColor: '#f0f0f0' },
    bottom: { transform: 'rotateX(-90deg) translateZ(150px)', backgroundColor: '#a0a0a0', boxShadow: '0 50px 100px rgba(0,0,0,0.2)' },
    
    content: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem',
      lineHeight: '1.6',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
      gap: '2rem',
      marginTop: '3rem',
    },
    card: {
      backgroundColor: '#fff',
      padding: '1.5rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    },
    cta: {
      display: 'inline-block',
      marginTop: '2rem',
      padding: '1rem 2.5rem',
      backgroundColor: '#333',
      color: '#fff',
      textDecoration: 'none',
      fontSize: '0.9rem',
      letterSpacing: '0.1rem',
      transition: 'background 0.3s',
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>LUXE INTERIORS</h1>
        <p style={styles.subtitle}>Modern 3D Spatial Design & Architecture</p>
      </header>

      <div style={styles.scene}>
        <div style={styles.cube}>
          <div style={{...styles.face, ...styles.front}}></div>
          <div style={{...styles.face, ...styles.back}}></div>
          <div style={{...styles.face, ...styles.right}}></div>
          <div style={{...styles.face, ...styles.left}}></div>
          <div style={{...styles.face, ...styles.top}}></div>
          <div style={{...styles.face, ...styles.bottom}}></div>
        </div>
      </div>

      <main style={styles.content}>
        <section>
          <h2>Design Beyond Dimensions</h2>
          <p>
            Hum aapke space ko sirf design nahi karte, hum use ek experience banate hain. 
            Hamara 3D visualization process aapko aapke sapno ke ghar ka ehsas construction se pehle hi kara deta hai.
          </p>
          
          <div style={styles.grid}>
            <div style={styles.card}>
              <h3>Residential</h3>
              <p>Luxury living rooms, cozy bedrooms, and modern kitchens designed for comfort.</p>
            </div>
            <div style={styles.card}>
              <h3>Commercial</h3>
              <p>Productive office spaces and attractive retail interiors that boost your brand.</p>
            </div>
            <div style={styles.card}>
              <h3>3D Rendering</h3>
              <p>High-fidelity architectural visualizations that bring every detail to life.</p>
            </div>
          </div>

          <div style={{textAlign: 'center'}}>
            <a href="#" style={styles.cta}>CONSULT AN EXPERT</a>
          </div>
        </section>
      </main>

      <footer style={{padding: '4rem 2rem', textAlign: 'center', opacity: 0.6, fontSize: '0.8rem'}}>
        &copy; 2026 Luxe Interior Design Studio. All Rights Reserved.
      </footer>
    </div>
  );
};

export default InteriorDesign3D