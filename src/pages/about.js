'use client'; // if you're using App Router in Next.js

import React, { useEffect } from 'react';


export default function Skills() {
  const skills = [
    {
      category: "Network Technologies",
      items: ["Cisco IOS/NX-OS", "BGP/OSPF/EIGRP", "MPLS", "VLAN/VXLAN", "SD-WAN"]
    },
    {
      category: "Security",
      items: ["Firewalls (ASA, Palo Alto)", "VPN/IPSEC", "Zero Trust", "NAC", "IDS/IPS"]
    },
    {
      category: "Cloud & Automation",
      items: ["AWS/Azure Networking", "Ansible", "Python", "Terraform", "Docker"]
    },
    {
      category: "Monitoring & Tools",
      items: ["Wireshark", "SolarWinds", "PRTG", "Splunk", "NetFlow"]
    }
  ];

  const certifications = [
    "CCNA - Cisco Certified Network Associate",
    "CCNP - Cisco Certified Network Professional",
    "PCNSE - Palo Alto Networks Certified Network Security Engineer",
    "AWS Certified Advanced Networking"
  ];

  useEffect(() => {
    const section = document.querySelector('.skills-content');
    if (section) {
      section.classList.add('fade-in');
    }
  }, []);

  return (
    <section className="skills-bg text-light section-padding pt-5 position-relative overflow-hidden" style={{marginTop:"5%"}}>
      <div className="background-waves"></div>

      <div className="container skills-content position-relative">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Technical Expertise</h2>
          <p className="lead">Comprehensive Network Analysis and Infrastructure Skills</p>
        </div>

        <div className="row g-4">
          {skills.map((skillGroup, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card skill-card h-100 text-dark">
                <div className="card-body">
                  <h5 className="card-title text-primary">{skillGroup.category}</h5>
                  <ul className="list-unstyled mt-3">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <li key={skillIndex} className="mb-2">
                        <i className="fas fa-check text-success me-2"></i>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-12">
            <div className="card text-dark">
              <div className="card-body">
                <h4 className="card-title mb-4">Certifications</h4>
                <div className="row">
                  {certifications.map((cert, index) => (
                    <div key={index} className="col-md-6 col-lg-3 mb-3">
                      <div className="d-flex align-items-center">
                        <i className="fas fa-certificate text-warning me-2"></i>
                        <span>{cert}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-bg {
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          min-height: 100vh;
          position: relative;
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

        .skills-content {
          z-index: 1;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s ease, transform 1s ease;
        }

        .skills-content.fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .skill-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: none;
        }

        .skill-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(0, 123, 255, 0.4);
        }
      `}</style>
    </section>
  );
}
