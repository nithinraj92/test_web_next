
'use client';

import { useState } from 'react';

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    service: 'Digital Marketing',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('/api/quote', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (response.ok) {
      alert(result.message);

      setFormData({
        name: '',
        email: '',
        mobile: '',
        service: 'Digital Marketing',
        message: '',
      });
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error('Form submission error:', error);
    alert('Unable to submit the form. Please try again.');
  }
};

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <p className="fs-5 fw-medium text-primary">Get A Quote</p>
            <h1 className="display-5 mb-4">
              Need Our Expert Help? We're Here!
            </h1>
            <p>
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
              Aliqu diam amet diam et eos.
            </p>
            <p className="mb-4">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
              Clita erat ipsum et lorem et sit.
            </p>
            <a
              className="d-inline-flex align-items-center rounded overflow-hidden border border-primary"
              href="tel:+0123456789"
            >
              <span
                className="btn-lg-square bg-primary"
                style={{ width: '55px', height: '55px' }}
              >
                <i className="fa fa-phone-alt text-white"></i>
              </span>
              <span className="fs-5 fw-medium mx-4">
                +012 345 6789
              </span>
            </a>
          </div>

          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
            <h2 className="mb-4">Get A Free Quote</h2>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="name">Your Name</label>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="form-floating">
                    <input
                      type="email"
                      className="form-control"
                      id="mail"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="mail">Your Email</label>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="form-floating">
                    <input
                      type="tel"
                      className="form-control"
                      id="mobile"
                      name="mobile"
                      placeholder="Your Mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="mobile">Your Mobile</label>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="form-floating">
                    <select
                      className="form-select"
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Social Marketing">Social Marketing</option>
                      <option value="Content Marketing">Content Marketing</option>
                      <option value="Email Marketing">Email Marketing</option>
                    </select>
                    <label htmlFor="service">Choose A Service</label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating">
                    <textarea
                      className="form-control"
                      placeholder="Leave a message here"
                      id="message"
                      name="message"
                      style={{ height: '130px' }}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <label htmlFor="message">Message</label>
                  </div>
                </div>

                <div className="col-12 text-center">
                  <button
                    className="btn btn-primary w-100 py-3"
                    type="submit"
                  >
                    Submit Now
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
