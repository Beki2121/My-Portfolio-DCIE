import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Datacenter Infrastructure Engineer",
        "Datacenter Project Manager",
        "HCIP Certified",
        "Full Stack Developer",
        "UX/UI Designer",
        "Problem Solver & Critical Thinker",
        "Continuous Learner in Tech",
      ],

      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section id="hero" className="hero section dark-background">
      {/* <img
        src="/assets/img/hero-bg.jpg"
        alt="Hero Background"
        data-aos="fade-in"
      /> */}
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <h2>Bereket Habtamu</h2>
        <p>
          I'm <span ref={typedRef}></span>
        </p>
      </div>
    </section>
  );
};

export default Hero;
