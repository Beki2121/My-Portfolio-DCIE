import React, { useEffect } from 'react';

const projects = [
  {
    title: "Containment OSTA",
    image: "/assets/img/Projects/containmentofosta.jpg",
    description: "Project showing containment for OSTA.",
  },

  {
    title: "Containment INSA",
    image: "/assets/img/Projects/containmentofinsa.jpg",
    description: "Project showing containment for INSA.",
  },
  {
    title: "Containment MAU",
    image: "/assets/img/Projects/containmentofmau.jpg",
    description: "Project showing containment for MAU.",
  },
  {
    title: "Rack Base and Raisedfloor setup",
    image: "/assets/img/Projects/rackbase&raisedfloor.jpg",
    description: "Project showing rack base setup.",
  },
  {
    title: "Actuator Connection",
    image: "/assets/img/Projects/actuatorconnection.jpg",
    description: "Project showing actuator connections.",
  },

  {
    title: "Access Control Connection",
    image: "/assets/img/Projects/accesscontrolconnection.jpg",
    description: "Project related to DG house setup.",
  },
  {
    title: "Integrated PDF cable connection",
    image: "/assets/img/Projects/integratedpdfconnection.jpg",
    description: "Project showing cabling work.",
  },

  {
    title: "Fire Control Panel Connection",
    image: "/assets/img/Projects/firecontropanelconnection.jpg",
    description: "Project showing fire control panel connections.",
  },
  {
    title: "NMW Connection",
    image: "/assets/img/Projects/nmwconnection.jpg",
    description: "Project showing NMW connections.",
  },
  {
    title: "Cladding Foam Installation",
    image: "/assets/img/Projects/claddingfoaminstallation.jpg",
    description: "Project showing raised flooring setup.",
  },
  {
    title: "Cladding Installation",
    image: "/assets/img/Projects/cladding.jpg",
    description: "Project related to cladding.",
  },
  {
    title: "Rack Installation",
    image: "/assets/img/Projects/rackinstallation.jpg",
    description: "Project showing rack installation process.",
  },
  {
    title: "PDB Connection",
    image: "/assets/img/Projects/pdbconnection.jpg",
    description: "Project showing PDB connections.",
  },
  {
    title: "AVR Connection",
    image: "/assets/img/Projects/avrconnection.jpg",
    description: "Project showing AVR connections.",
  },
  {
    title: "cable route in side the rack",
    image: "/assets/img/Projects/ontherackcableroute.jpg",
    description: "Project showing cabling work.",
  },

  {
    title: "Data Cable Route",
    image: "/assets/img/Projects/datacableroute.jpg",
    description: "Project showing datacenter cable routing.",
  },

  {
    title: "On the Wall Cable Route",
    image: "/assets/img/Projects/onthewallcableroute.jpg",
    description: "Project showing cables routed on the wall.",
  },
  {
    title: "On Trough Cable Route",
    image: "/assets/img/Projects/ontroughcableroute.jpg",
    description: "Project showing cables routed on troughs.",
  },
  {
    title: "Under Raised Floor Cable Route",
    image: "/assets/img/Projects/underraisedfloorcablerout.jpg",
    description: "Project showing cabling under raised floor.",
  },

  {
    title: "rPDU Connection",
    image: "/assets/img/Projects/rpduconnection.jpg",
    description: "Project showing rPDU connections.",
  },
  {
    title: "Switch Connection",
    image: "/assets/img/Projects/switchconnection.jpg",
    description: "Project showing switch connections.",
  },
];





const iconBtnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.95)',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  fontSize: 22,
  color: '#222',
  margin: '0 8px',
  transition: 'background 0.2s, color 0.2s',
  border: 'none',
  cursor: 'pointer',
  position: 'relative',
  zIndex: 2,
};

const Portfolio = () => {
  useEffect(() => {
    if (window.GLightbox) {
      window.GLightbox({ selector: '.glightbox' });
    }
  }, []);

  return (
    <section id="portfolio" className="portfolio section dark-blue-bg">
      <div className="container section-title" data-aos="fade-up">
        <h2>Projects</h2>
        <p>
          Here are some key projects that showcase my{" "}
          <strong>Data Center Infrastructure Engineering (DCIE)</strong>{" "}
          expertise, including{" "}
          <strong>data center power and cooling optimization</strong>,{" "}
          <strong>network and server deployment</strong>, and{" "}
          <strong>automation and monitoring solutions</strong>. Each project
          demonstrates my ability to{" "}
          <strong>
            design, implement, and maintain high-performance, reliable systems
          </strong>{" "}
          and deliver <strong>impactful, real-world results</strong>.
        </p>
      </div>

      <div className="container">
        <div
          className="isotope-layout"
          data-default-filter="*"
          data-layout="masonry"
          data-sort="original-order"
        >
          <div
            className="row gy-4 isotope-container"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {projects.map((project) => (
              <div
                className={`col-lg-4 col-md-6 portfolio-item isotope-item ${project.filter}`}
                key={project.title}
              >
                <div
                  className="portfolio-content h-100 position-relative"
                  style={{
                    overflow: "hidden",
                    borderRadius: 12,
                    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                  }}
                >
                  <img
                    src={project.image}
                    className="img-fluid w-100"
                    alt={project.title}
                    style={{
                      borderRadius: 12,
                      minHeight: 220,
                      objectFit: "cover",
                    }}
                  />

                  <div
                    className="portfolio-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
                    style={{
                      background: "rgba(10, 24, 60, 0.92)",
                      color: "#fff",
                      opacity: 0,
                      transition: "opacity 0.4s",
                      zIndex: 2,
                    }}
                  >
                    <div className="text-center px-3">
                      <h5 className="fw-bold mb-2">{project.title}</h5>
                      <p className="mb-2" style={{ fontSize: "1.05em" }}>
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="portfolio-info p-3"
                    style={{
                      background: "#fff",
                      borderRadius: "0 0 12px 12px",
                      minHeight: 110,
                      zIndex: 1,
                      transition: "opacity 0.4s",
                    }}
                  >
                    <p className="fw-bold mb-1">{project.title}</p>
                  </div>
                </div>

                <style>{`
              .portfolio-content:hover .portfolio-overlay {
                opacity: 1 !important;
              }
              .portfolio-content:hover .portfolio-info {
                opacity: 0 !important;
              }
            `}</style>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio; 