import React from "react";
import {
  FaServer,
  FaNetworkWired,
  FaPlug,
  FaTools,
  FaChartBar,
  FaFire,
  FaClipboardCheck,
  FaCamera,
  FaLaptopCode,
} from "react-icons/fa";

const services = [
  {
    title: "Enterprise Data Center Design & Deployment",
    icon: <FaServer color="#0d6efd" size={38} />,
    description:
      "Strategically plan, design, and deploy enterprise-class data centers with scalable architecture, optimized layouts, and high availability to support critical business operations.",
  },
  {
    title: "Structured Cabling & Network Systems",
    icon: <FaNetworkWired color="#6610f2" size={38} />,
    description:
      "Engineer and implement structured cabling and network infrastructures to deliver high-performance, secure, and reliable data communication across all facility levels.",
  },
  {
    title: "Power & Cooling Systems",
    icon: <FaPlug color="#fd7e14" size={38} />,
    description:
      "Design, install, and maintain resilient power distribution, backup solutions, and precision cooling systems to ensure uninterrupted, energy-efficient operations.",
  },
  {
    title: "Commissioning, Maintenance & Optimization",
    icon: <FaTools color="#20c997" size={38} />,
    description:
      "Perform rigorous commissioning, proactive maintenance, and system optimization to maximize operational efficiency, uptime, and lifecycle performance.",
  },
  {
    title: "Facility Monitoring & Management",
    icon: <FaChartBar color="#ffc107" size={38} />,
    description:
      "Deploy advanced monitoring and management systems to track environmental conditions, energy consumption, and operational metrics for data-driven facility management.",
  },
  {
    title: "Fire Protection & Safety Systems",
    icon: <FaFire color="#0dcaf0" size={38} />,
    description:
      "Implement comprehensive fire detection, suppression, and safety protocols to safeguard personnel, assets, and equipment in compliance with industry regulations.",
  },
  {
    title: "Data Center Standards, Regulations & Compliance",
    icon: <FaClipboardCheck color="#6610f2" size={38} />,
    description:
      "Ensure full compliance with industry standards, best practices, and regulatory frameworks to maintain certifications, mitigate risks, and enhance operational credibility.",
  },
  {
    title: "CCTV & Surveillance System Installation",
    icon: <FaCamera color="#fd7e14" size={38} />,
    description:
      "Design and deploy advanced CCTV and surveillance solutions for continuous monitoring, security assurance, and risk mitigation across enterprise facilities.",
  },
  {
    title: "Professional Web Development",
    icon: <FaLaptopCode color="#0d6efd" size={38} />,
    description:
      "Develop responsive, secure, and scalable web applications tailored to business needs, leveraging modern technologies such as React, Node.js, and SQL/NoSQL databases.",
  },
];

const Services = () => (
  <section id="services" className="services section">
    <div className="container section-title" data-aos="fade-up">
      <h2>Services</h2>
      <p>
        As a Data Center Infrastructure Engineer and IT solutions specialist, I
        provide end-to-end services spanning enterprise data center design,
        deployment, and management, as well as professional web and application
        development. My focus is on delivering scalable, secure, and
        high-performance solutions aligned with industry best practices.
      </p>
    </div>
    <div className="container">
      <div className="row gy-4">
        {services.map((service, idx) => (
          <div
            className="col-lg-4 col-md-6 service-item d-flex"
            data-aos="fade-up"
            data-aos-delay={100 * (idx + 1)}
            key={service.title}
          >
            <div
              className="icon flex-shrink-0 d-flex align-items-center justify-content-center me-3"
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "rgba(13,110,253,0.08)",
              }}
            >
              {service.icon}
            </div>
            <div>
              <h4 className="title mb-2" style={{ fontWeight: 600 }}>
                {service.title}
              </h4>
              <p className="description mb-0" style={{ color: "#444" }}>
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
