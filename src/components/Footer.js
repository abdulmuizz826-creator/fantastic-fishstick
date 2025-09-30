export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 border-top border-secondary">
      <div className="container">
        <div className="row align-items-center text-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; 2025 Network Analyst Portfolio. All rights reserved.</p>
          </div>
          <div className="col-md-6 mt-3 mt-md-0">
            <div className="d-flex justify-content-center gap-3">
              <a href="#" className="text-white">
                <i className="fab fa-linkedin fa-lg"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fab fa-github fa-lg"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}