import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaDatabase,
  FaWordpress,
  FaRegComments,
  FaGitAlt,
  FaFigma,
  FaSass,
  FaNpm,
  FaYarn,
  FaVuejs,
  FaAngular,
  FaPython,
  FaJava,
  FaPhp,
  FaLinux,
  FaDocker,
  FaAws,
  FaMobileAlt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiJquery,
  SiExpress,
  SiAdobephotoshop,
  SiMysql,
  SiSocketdotio,
  SiChatbot,
  SiRedux,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiFirebase,
  SiNextdotjs,
  SiReact,
  SiReactrouter,
  SiReacthookform,
  SiExpo,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Data Center Deployment",
    icon: "bi bi-building",
    skills: [
      { name: "Huawei HCIP–Data Center Facility Deployment", icon: "🏅" },
      { name: "Enterprise Data Center Design & Deployment", icon: "🏢" },
      { name: "Structured Cabling & Network Systems", icon: "🧵" },
      { name: "Power & Cooling Systems", icon: "⚡" },
      { name: "Commissioning, Maintenance & Optimization", icon: "🛠️" },
      { name: "Facility Monitoring & Management", icon: "📊" },
      { name: "Fire Protection & Safety Systems", icon: "🔥" },
      { name: "Data Center Standards, Regulations & Compliance", icon: "📜" },
    ],
  },
  {
    title: "Full-Stack Development",
    icon: "bi bi-code-slash",
    skills: [
      {
        name: "HTML5 / CSS3 / JavaScript",
        icon: <SiJavascript color="#f7df1e" />,
      },
      { name: "React & React Router", icon: <FaReact color="#61dafb" /> },
      { name: "Node.js & Express.js", icon: <FaNodeJs color="#3c873a" /> },
      { name: "RESTful API & Real-Time (Socket.io)", icon: "🔗" },
      { name: "MySQL & MongoDB", icon: <SiMysql color="#00758f" /> },
      { name: "Authentication & Security", icon: "🔒" },
      {
        name: "UI/UX Design (Figma, Photoshop)",
        icon: <FaFigma color="#a259ff" />,
      },
      { name: "Git & Version Control", icon: <FaGitAlt color="#f34f29" /> },
    ],
  },
];

const About = () => (
  <>
    <section
      id="about"
      className="about section"
      style={{
        background: "linear-gradient(120deg, #f0f4ff 0%, #e9f0ff 100%)",
        padding: "60px 0",
      }}
    >
      <div className="container" data-aos="fade-up">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-10">
            <div
              className="d-flex flex-column flex-md-row align-items-center justify-content-between shadow-lg"
              style={{
                borderRadius: 32,
                background: "rgba(255,255,255,0.98)",
                overflow: "hidden",
                minHeight: 320,
                position: "relative",
              }}
            >
              {/* Profile Image */}
              <div
                className="d-flex flex-column align-items-center justify-content-center p-4"
                style={{
                  background:
                    "linear-gradient(135deg, #0d6efd 60%, #61dafb 100%)",
                  minWidth: 260,
                  minHeight: 320,
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "50%",
                    padding: 8,
                    boxShadow: "0 4px 24px rgba(13,110,253,0.12)",
                  }}
                >
                  <img
                    src="/assets/img/my-profile-img.jpg"
                    alt="Profile"
                    className="img-fluid rounded-circle"
                    style={{
                      width: 140,
                      height: 140,
                      objectFit: "cover",
                      border: "4px solid #61dafb",
                    }}
                  />
                </div>
                <a
                  href="/assets/Resume/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light btn-sm mt-4 px-4 fw-bold shadow-sm"
                  style={{ borderRadius: 20, letterSpacing: 1 }}
                >
                  <i className="bi bi-download me-2"></i>Download Resume
                </a>
              </div>
              {/* Info Content */}
              <div
                className="flex-grow-1 p-4 p-md-5"
                style={{
                  background:
                    "linear-gradient(120deg, #f8fafc 0%, #e9f0ff 100%)",
                }}
              >
                <h1
                  className="fw-bold mb-2"
                  style={{
                    color: "#0d6efd",
                    fontSize: "2.5rem",
                    letterSpacing: 1,
                  }}
                >
                  Bereket Habtamu
                </h1>
                <h4 className="mb-3" style={{ color: "#222", fontWeight: 600 }}>
                  Data Center Infrastructure Engineer
                </h4>
                <div
                  className="mb-3"
                  style={{
                    fontSize: "1.15rem",
                    color: "#444",
                    lineHeight: 1.7,
                  }}
                >
                  <span
                    style={{
                      background: "rgba(13,110,253,0.08)",
                      color: "#0d6efd",
                      borderRadius: 8,
                      padding: "2px 10px",
                      fontWeight: 500,
                      fontSize: "1em",
                    }}
                  >
                    HCIP Certified | Full-Stack Web Developer
                  </span>
                </div>
                <p
                  className="mb-4"
                  style={{ fontSize: "1.08rem", color: "#333", maxWidth: 600 }}
                >
                  I am a <strong>Data Center Infrastructure Engineer</strong>{" "}
                  with expertise in
                  <strong> deploying,</strong>{" "}
                  <strong>and managing enterprise-grade data centers.</strong>{" "}
                  Certified in Huawei{" "}
                  <strong>HCIP–Data Center Facility Deployment</strong>, I
                  specialize in delivering high-availability, efficient, and
                  compliant infrastructures. <br /> <br /> Alongside my
                  infrastructure background, I am also a{" "}
                  <strong>certified full-stack web developer</strong>, enabling
                  me to bridge physical systems with digital platforms and
                  support cloud and digital transformation initiatives.
                </p>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-envelope-fill text-primary me-2"></i>
                      <a
                        href="mailto:berekethabtamu2121@gmail.com"
                        className="text-decoration-none text-reset"
                      >
                        berekethabtamu2121@gmail.com
                      </a>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-telephone-fill text-primary me-2"></i>
                      <a
                        href="tel:+251925663434"
                        className="text-decoration-none text-reset"
                      >
                        +251-925663434
                      </a>
                    </div>
                  </div>
                  <div className="col-12 col-md-6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="skills" className="skills section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p className="py-3">
          As a <strong>Data Center Infrastructure Engineer</strong> with
          <strong> Huawei HCIP certification</strong> and a
          <strong> Full-Stack Web Development</strong> background, I combine
          expertise in <strong>data center deployment</strong>,
          <strong> network & cabling systems</strong>, and
          <strong> mission-critical facilities</strong> with the ability to
          build <strong>modern, scalable web applications</strong>. This unique
          skillset allows me to bridge{" "}
          <strong>infrastructure and software</strong>, delivering end-to-end
          solutions that support
          <strong> cloud readiness</strong> and
          <strong> digital transformation</strong>.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4">
          {skillGroups.map((group) => (
            <div className="col-md-6" key={group.title}>
              {" "}
              {/* changed to 6 for two columns */}
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h4 className="card-title mb-3">
                    <i className={`${group.icon} me-2`}></i>
                    {group.title}
                  </h4>
                  <ul className="list-unstyled mb-0">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="mb-2 d-flex align-items-center"
                        style={{
                          background: "rgba(240,245,255,0.7)",
                          borderRadius: 8,
                          padding: "6px 10px",
                          marginBottom: 8,
                        }}
                      >
                        <span style={{ fontSize: 22, marginRight: 10 }}>
                          {skill.icon}
                        </span>
                        <span style={{ fontWeight: 500 }}>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
