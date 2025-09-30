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

  return (
    <section className="section-padding bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Technical Expertise</h2>
          <p className="lead">Comprehensive network analysis and infrastructure skills</p>
        </div>

        <div className="row g-4">
          {skills.map((skillGroup, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card skill-card h-100">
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
            <div className="card">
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
    </section>
  );
}