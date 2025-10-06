import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Service from "./components/Service";
import OurWork from "./components/OurWork";
import Teams from "./components/Teams";
import Contactus from "./components/Contactus";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { motion } from "motion/react";
function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;
        outlineRef.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []); 

  return (
    <motion.div 
    initial={{opacity: 0, y:-50}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.6,ease:'easeOut'}}
    className={theme === "dark" ? "dark" : ""}>
      <div className="bg-white dark:bg-black relative">
        <Toaster />
        <Navbar theme={theme} settheme={setTheme} />
        <Hero />
        <TrustedBy />
        <Service />
        <OurWork />
        <Teams />
        <Contactus />
        <Footer theme={theme} />

        {/* Cursor Outline */}
        <div
          ref={outlineRef}
          className="fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]"
          style={{transition: 'transform 0.1s ease-out'}}
        ></div>

        {/* Cursor Dot */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]"
        ></div>
      </div>
    </motion.div>
  );
}

export default App;
