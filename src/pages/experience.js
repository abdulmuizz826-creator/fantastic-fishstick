import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaNetworkWired, FaLaptopCode, FaTools } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const experiences = [
  {
    title: 'Senior Network Analyst',
    company: 'TechCorp Inc.',
    duration: '2018 - Present',
    description:
      'Managed network operations for a 500+ user environment, including monitoring and optimization.',
    icon: <FaNetworkWired size={32} className="text-primary mb-3" />,
  },
  {
    title: 'Network Engineer',
    company: 'NetSolutions LLC',
    duration: '2015 - 2018',
    description:
      'Designed and deployed LAN/WAN infrastructures for clients in various industries.',
    icon: <FaLaptopCode size={32} className="text-success mb-3" />,
  },
  {
    title: 'Junior Network Technician',
    company: 'DataNet Services',
    duration: '2013 - 2015',
    description:
      'Provided support for network hardware and software issues.',
    icon: <FaTools size={32} className="text-warning mb-3" />,
  },
];

export default function Experience() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <section id="experience" className="py-5 hero-background text-white" style={{marginTop:"5%"}}>
      <Container>
        <h2 className="text-center mb-5 fw-bold">Professional Experience</h2>
        <Row className="g-4">
          {experiences.map((exp, index) => (
            <Col key={index} md={6} lg={4} data-aos="fade-up" data-aos-delay={index * 100}>
              <Card className="h-100 shadow-sm border-0 text-center p-3">
                <div>{exp.icon}</div>
                <Card.Body>
                  <Card.Title className="fw-semibold text-dark">{exp.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {exp.company} | {exp.duration}
                  </Card.Subtitle>
                  <Card.Text className="text-dark">{exp.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <style jsx>{`
        .hero-background {
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          color: #fff;
        }
      `}</style>
    </section>
  );
}