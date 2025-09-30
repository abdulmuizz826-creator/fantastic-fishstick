
import Link from 'next/link';
import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    // Add fade-in animation by adding a class on mount
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.classList.add('animate-on-load');
    }
  }, []);

  return (
    <section className="hero-bg text-white section-padding pt-5 position-relative overflow-hidden" style={{marginTop:"5%",}}>
      {/* Background waves */}
      <div className="background-waves"></div>

      <div className="container hero-content text-center">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <h1 className="display-4 fw-bold mb-3 animate-text">
              Network Infrastructure Specialist
            </h1>
            <p className="lead mb-4 animate-text-delay">
              Designing, implementing, and optimizing secure and scalable network solutions 
              with 10+ years of experience in enterprise environments.
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap animate-buttons">
              <Link href="/projects" passHref>
                <button className="btn btn-primary btn-lg">
                  View My Work
                </button>
              </Link>
              <Link href="/experience" passHref>
                <button className="btn btn-outline-light btn-lg">
                  View My Resume
                </button>
              </Link>
            </div>
            <div className="mt-5 animate-badges">
              <h5>Specializing in:</h5>
              <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
                <span className="badge bg-secondary p-2">Cisco Technologies</span>
                <span className="badge bg-secondary p-2">Network Security</span>
                <span className="badge bg-secondary p-2">Cloud Networking</span>
                <span className="badge bg-secondary p-2">SD-WAN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    
      <style jsx>{`
        .hero-bg {
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          min-height: 80vh;
          position: relative;
          overflow: hidden;
        }

        /* Animation Keyframes */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Fade-in and slide-up animations */
        .animate-on-load .animate-text {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-on-load .animate-text-delay {
          animation: fadeInUp 0.8s ease-out 0.3s forwards;
          opacity: 0; /* Initially hidden */
        }

        .animate-on-load .animate-buttons {
          animation: fadeInUp 0.8s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-on-load .animate-badges {
          animation: fadeInUp 0.8s ease-out 0.9s forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}