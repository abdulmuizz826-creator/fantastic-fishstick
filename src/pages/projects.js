'use client'; // Required for App Router

import React, { useEffect } from 'react';
import { FaProjectDiagram, FaTools, FaCloud, FaShieldAlt } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Projects() {
  const projects = [
    {
      title: "Enterprise Network Migration",
      description: "Led migration from traditional network infrastructure to SD-WAN across 50+ locations",
      technologies: ["Cisco SD-WAN", "BGP", "MPLS", "Python Automation"],
      outcome: "40% cost reduction, 60% performance improvement",
      icon: <FaProjectDiagram size={36} className="text-primary mb-3" />,
    },
    {
      title: "Zero Trust Security Implementation",
      description: "Designed and implemented Zero Trust architecture for financial institution",
      technologies: ["Palo Alto Firewalls", "Cisco ISE", "SAML", "Micro-segmentation"],
      outcome: "Enhanced security posture, reduced attack surface by 85%",
      icon: <FaShieldAlt size={36} className="text-danger mb-3" />,
    },
    {
      title: "Cloud Network Optimization",
      description: "Optimized AWS/Azure hybrid cloud network architecture for scalability",
      technologies: ["AWS Direct Connect", "Azure ExpressRoute", "Terraform", "Ansible"],
      outcome: "99.99% uptime, 50% lower latency",
      icon: <FaCloud size={36} className="text-info mb-3" />,
    }
  ];

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <section className="projects-bg text-light section-padding pt-5 position-relative overflow-hidden" style={{marginTop:"5%"}}>
      {/* Background waves */}
      <div className="background-waves"></div>

      <div className="container position-relative">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Network Projects</h2>
          <p className="lead">Real-world implementations and solutions</p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="col-lg-4 col-md-6"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="card project-card h-100 shadow-sm border-0 text-dark">
                <div className="card-body text-center">
                  <div>{project.icon}</div>
                  <h5 className="card-title text-primary">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  
                  <h6 className="mt-4">Technologies Used:</h6>
                  <div className="mb-3">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="badge bg-light text-dark me-1 mb-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="alert alert-success mt-3">
                    <strong>Outcome:</strong> {project.outcome}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .projects-bg {
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          min-height: 100vh;
        }

        .background-waves {
          position: absolute;
          top: -50px;
          left: 0;
          width: 150%;
          height: 200px;
          background: url('https://svgshare.com/i/_S6.svg') repeat-x;
          background-size: contain;
          animation: waveMove 10s linear infinite;
          opacity: 0.1;
          pointer-events: none;
          z-index: 0;
        }

        @keyframes waveMove {
          0% {
            background-position-x: 0;
          }
          100% {
            background-position-x: 1000px;
          }
        }

        .project-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .project-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(0, 123, 255, 0.4);
        }

        .badge {
          font-size: 0.85rem;
          padding: 0.5em 0.75em;
          border-radius: 0.5em;
        }
      `}</style>
    </section>
  );
}
