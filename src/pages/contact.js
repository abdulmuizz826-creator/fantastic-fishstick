import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic
    console.log('Form submitted:', formData);
  };

  return (
    <section className="section-padding pt-5 bg-dark text-white" style={{marginTop:"5%"}}>
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold">Get In Touch</h2>
              <p className="lead">Ready to discuss your network infrastructure needs</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <textarea
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Send Message
                  </button>
                </div>
              </div>
            </form>

            <div className="row mt-5 text-center">
              <div className="col-md-4">
                <a href="mailto:contact@networkanalyst.com" className="text-white text-decoration-none">
                  <i className="fas fa-envelope fa-2x text-primary mb-3"></i>
                  <h5>Email</h5>
                  <p>contact@networkanalyst.com</p>
                </a>
              </div>
              <div className="col-md-4">
                <a href="tel:+23437018700" className="text-white text-decoration-none">
                  <i className="fas fa-phone fa-2x text-primary mb-3"></i>
                  <h5>Phone</h5>
                  <p>+23437018700</p>
                </a>
              </div>
              <div className="col-md-4">
                <a href="https://maps.app.goo.gl/mMbqAUgPeJsiyeZb7" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none">
                  <i className="fas fa-map-marker-alt fa-2x text-primary mb-3"></i>
                  <h5>Location</h5>
                  <p>Kaduna, Nigeria</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
