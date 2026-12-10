
import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Float
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./App.css";

gsap.registerPlugin(ScrollTrigger);


function Building() {
  const ref = useRef();

  const glass = new THREE.MeshPhysicalMaterial({
    color: "#087fbd",
    metalness: 0.65,
    roughness: 0.12,
    clearcoat: 1
  });

  useFrame((state, delta) => {
    if (!ref.current) return;

    const progress =
      window.scrollY /
      Math.max(1, document.body.scrollHeight - window.innerHeight);

    ref.current.rotation.y = THREE.MathUtils.damp(
      ref.current.rotation.y,
      -0.3 + progress * Math.PI * 2 + state.pointer.x * 0.12,
      3,
      delta
    );

    ref.current.rotation.x = THREE.MathUtils.damp(
      ref.current.rotation.x,
      -0.08 + progress * 0.5 + state.pointer.y * 0.05,
      3,
      delta
    );

    ref.current.scale.setScalar(
      1 + Math.sin(progress * Math.PI) * 0.12
    );
  });

  const white = "#f4faff";
  const blue = "#07558c";

  return (
    <group ref={ref}>
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 2.5]} />
        <meshStandardMaterial color={white} />
      </mesh>

      <mesh position={[0, 2, 1.27]}>
        <boxGeometry args={[3.7, 3.8, 0.06]} />
        <primitive object={glass} attach="material" />
      </mesh>

      {[0.7, 1.8, 2.9, 4].map((y, i) => (
        <mesh key={i} position={[0, y, 1.35]} castShadow>
          <boxGeometry args={[4.1, 0.1, 0.15]} />
          <meshStandardMaterial color={white} />
        </mesh>
      ))}

      {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 2.1, 1.4]}>
          <boxGeometry args={[0.045, 3.6, 0.06]} />
          <meshStandardMaterial color={blue} metalness={0.7} />
        </mesh>
      ))}

      {[1.1, 2.2, 3.3].map((y, i) => (
        <group key={i} position={[0, y, 1.55]}>
          <mesh position={[0, 0, 0.2]} castShadow>
            <boxGeometry args={[4.2, 0.09, 0.55]} />
            <meshStandardMaterial color="#d9ecf8" />
          </mesh>

          <mesh position={[0, 0.3, 0.45]}>
            <boxGeometry args={[4, 0.035, 0.035]} />
            <meshStandardMaterial color="#8ac9ed" metalness={0.8} />
          </mesh>

          {Array.from({ length: 13 }).map((_, j) => (
            <mesh key={j} position={[-1.85 + j * 0.31, 0.15, 0.45]}>
              <boxGeometry args={[0.025, 0.3, 0.025]} />
              <meshStandardMaterial color="#8ac9ed" />
            </mesh>
          ))}
        </group>
      ))}

      <mesh position={[0, 0.45, 1.4]}>
        <boxGeometry args={[1.1, 0.9, 0.12]} />
        <meshStandardMaterial color="#062c4b" />
      </mesh>

      {[-1.55, 1.55].map((x, i) => (
        <mesh key={i} position={[x, 0.75, 1.4]} castShadow>
          <boxGeometry args={[0.2, 1.4, 0.2]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      <mesh position={[0, 4.15, 0]} castShadow>
        <boxGeometry args={[4.4, 0.2, 2.8]} />
        <meshStandardMaterial color="#d7eaf7" />
      </mesh>

      <mesh position={[0, 4.65, 0]}>
        <boxGeometry args={[1.5, 0.8, 1.1]} />
        <meshStandardMaterial color="#e5f4ff" />
      </mesh>

      <mesh position={[0, 5.1, 0]}>
        <boxGeometry args={[1.7, 0.08, 1.3]} />
        <meshStandardMaterial color="#078bd3" />
      </mesh>

      {[-1.9, 1.9].map((x, i) => (
        <mesh key={i} position={[x, 2, 1.4]}>
          <boxGeometry args={[0.12, 4, 0.15]} />
          <meshStandardMaterial color="#0879b8" />
        </mesh>
      ))}

      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[4.7, 0.2, 3]} />
        <meshStandardMaterial color="#07558c" />
      </mesh>
    </group>
  );
}


function FloatingElements() {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 0.12;
    ref.current.rotation.x = Math.sin(
      state.clock.elapsedTime * 0.3
    ) * 0.1;
  });

  return (
    <group ref={ref}>
      {[[-3, 2, -1], [3, 3, -2], [2, 0, -2], [-2, 4, -2]].map(
        (position, i) => (
          <Float key={i} speed={1 + i * 0.2} floatIntensity={0.8}>
            <mesh position={position}>
              <icosahedronGeometry args={[0.25 + i * 0.05, 1]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#159de0" : "#9bdcff"}
                metalness={0.6}
                roughness={0.2}
                wireframe={i % 2 === 0}
              />
            </mesh>
          </Float>
        )
      )}
    </group>
  );
}


function ArchitecturalScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [6, 4.5, 8], fov: 35 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#eaf6ff"]} />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[6, 9, 7]}
        intensity={2.5}
        castShadow
      />

      <pointLight
        position={[-5, 4, -4]}
        intensity={1.5}
        color="#55c5ff"
      />

      <Building />
      <FloatingElements />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.22, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#e8f5ff" />
      </mesh>

      <ContactShadows
        position={[0, -0.2, 0]}
        opacity={0.4}
        scale={12}
        blur={2.5}
      />

      <Environment preset="city" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        target={[0, 2, 0]}
        minPolarAngle={0.8}
        maxPolarAngle={2}
      />
    </Canvas>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "Modern Commercial Building",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000"
    },
    {
      title: "Luxury Residential Design",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
    },
    {
      title: "Modern Office Architecture",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
    }
  ];

  const services = [
    ["01", "Architectural Design", "Creative and modern architectural planning."],
    ["02", "Interior Design", "Beautiful and functional interior spaces."],
    ["03", "Construction", "Quality construction with modern technology."],
    ["04", "3D Visualization", "Realistic 3D concepts before construction."]
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.utils.toArray(".depth-section").forEach((section) => {
        gsap.fromTo(
          section,
          {
            opacity: 0.25,
            rotateX: 12,
            scale: 0.88,
            y: 100,
            transformPerspective: 1200
          },
          {
            opacity: 1,
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 35%",
              scrub: 1
            }
          }
        );
      });

      gsap.fromTo(".about-image",
        { rotateY: -35, rotateX: 12, x: -100, scale: 0.8 },
        {
          rotateY: 0,
          rotateX: 0,
          x: 0,
          scale: 1,
          scrollTrigger: {
            trigger: ".about",
            start: "top 85%",
            end: "top 30%",
            scrub: 1
          }
        }
      );

      gsap.fromTo(".about-text",
        { x: 100, opacity: 0, rotateY: 20 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          scrollTrigger: {
            trigger: ".about",
            start: "top 80%",
            end: "top 35%",
            scrub: 1
          }
        }
      );

      gsap.fromTo(".service-card",
        { y: 120, rotateY: 35, rotateX: 20, opacity: 0, scale: 0.75 },
        {
          y: 0,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".services",
            start: "top 75%",
            end: "center 45%",
            scrub: 1
          }
        }
      );

      gsap.fromTo(".project-card",
        { y: 150, rotateY: 25, rotateX: 15, scale: 0.75, opacity: 0 },
        {
          y: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".projects",
            start: "top 80%",
            end: "center 45%",
            scrub: 1
          }
        }
      );

      gsap.fromTo(".cta-inner",
        { scale: 0.65, rotateX: 25, y: 100, opacity: 0 },
        {
          scale: 1,
          rotateX: 0,
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: ".cta",
            start: "top 90%",
            end: "center 50%",
            scrub: 1
          }
        }
      );

      gsap.to(".floating-shape.one", {
        y: -120,
        rotate: 180,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(".floating-shape.two", {
        y: 180,
        rotate: -180,
        scrollTrigger: {
          trigger: ".about",
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.utils.toArray(".parallax-image").forEach((img) => {
        gsap.to(img, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("load", refresh);
    const timer = setTimeout(refresh, 500);

    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div className="website">

      <nav>
        <div className="logo">
          PRATAP EPS
          <span>PVT. LIMITED</span>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`navlinks ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a className="contact-btn" href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="floating-shape one" />
        <div className="floating-shape two" />

        <div className="hero-content">
          <span className="tag">BUILDING THE FUTURE</span>

          <h1>
            We Create
            <br />
            <span>Modern Spaces.</span>
          </h1>

          <p>
            PRATAP EPS PVT. LIMITED brings innovative architectural
            concepts, modern construction and creative design together
            to build spaces for tomorrow.
          </p>

          <a className="primary-btn" href="#projects">
            Explore Projects →
          </a>
        </div>

        <div className="hero-scene">
          <ArchitecturalScene />
          <div className="scene-label">
            DRAG TO ROTATE • SCROLL TO ANIMATE
          </div>
        </div>
      </header>

      <div className="stats depth-section">
        <div><h2>3D</h2><p>Modern Visualization</p></div>
        <div><h2>100%</h2><p>Design Focus</p></div>
        <div><h2>360°</h2><p>Creative Perspective</p></div>
      </div>

      <section className="content-section about depth-section" id="about">
        <div className="about-grid">
          <div className="about-image">
            <img
              className="parallax-image"
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000"
              alt="Modern architecture"
            />
          </div>

          <div className="about-text">
            <span className="tag">ABOUT OUR COMPANY</span>
            <h2>Designing Spaces. Creating Experiences.</h2>
            <p>We believe that great architecture combines creativity, functionality and modern technology.</p>
            <p>Our approach focuses on innovative design, attention to detail and quality in every project.</p>
            <a className="primary-btn" href="#contact">Know More →</a>
          </div>
        </div>
      </section>

      <section className="content-section services depth-section" id="services">
        <div className="section-heading">
          <small>WHAT WE DO</small>
          <h2>Our Services</h2>
          <p>Innovative solutions for modern architecture and construction.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service[0]}>
              <div className="service-number">{service[0]}</div>
              <h3>{service[1]}</h3>
              <p>{service[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section projects depth-section" id="projects">
        <div className="section-heading">
          <small>OUR WORK</small>
          <h2>Featured Projects</h2>
          <p>Explore modern architectural concepts and design inspiration.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <img src={project.image} alt={project.title} />
              <div className="project-info">
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta depth-section" id="contact">
        <div className="cta-inner">
          <h2>Let's Build Something Great</h2>
          <p>Have a project in mind? Let's discuss your ideas.</p>
          <a href="mailto:info@pratapeps.com">Get In Touch →</a>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} PRATAP EPS PVT. LIMITED.
        All Rights Reserved.
      </footer>

    </div>
  );
}
