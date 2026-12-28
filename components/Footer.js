'use client';

import { useState } from 'react';


import Link from 'next/link';

export default function Footer() {

const [email, setEmail] = useState('');
const [message, setMessage] = useState('');
const [loading, setLoading] = useState(false);

const handleNewsletterSubmit = async (e) => {
  e.preventDefault();

  setMessage('');
  setLoading(true);

  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const result = await response.json();

    setMessage(result.message);

    if (response.ok) {
      setEmail('');
    }
  } catch (error) {
    console.error('Newsletter submission error:', error);
    setMessage('Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
};
  return (
    <>
      {/* Footer Start */}
      <div className="container-fluid bg-dark footer mt-5 py-5 wow fadeIn"
        data-wow-delay="0.1s">

        <div className="container py-5">
          <div className="row g-5">

            {/* Our Office */}
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">Our Office</h4>

              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3"></i>
                123 Street, New York, USA
              </p>

              <p className="mb-2">
                <i className="fa fa-phone-alt me-3"></i>
                +012 345 67890
              </p>

              <p className="mb-2">
                <i className="fa fa-envelope me-3"></i>
                info@example.com
              </p>

              <div className="d-flex pt-3">
                <a className="btn btn-square btn-light rounded-circle me-2" href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a className="btn btn-square btn-light rounded-circle me-2" href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a className="btn btn-square btn-light rounded-circle me-2" href="#">
                  <i className="fab fa-youtube"></i>
                </a>
                <a className="btn btn-square btn-light rounded-circle me-2" href="#">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">Quick Links</h4>

              <Link className="btn btn-link" href="/about">About Us</Link>
              <Link className="btn btn-link" href="/contact">Contact Us</Link>
              <Link className="btn btn-link" href="/service">Our Services</Link>
              <Link className="btn btn-link" href="#">Terms & Condition</Link>
              <Link className="btn btn-link" href="#">Support</Link>
            </div>

            {/* Business Hours */}
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">Business Hours</h4>

              <p className="mb-1">Monday - Friday</p>
              <h6 className="text-light">09:00 am - 07:00 pm</h6>

              <p className="mb-1">Saturday</p>
              <h6 className="text-light">09:00 am - 12:00 pm</h6>

              <p className="mb-1">Sunday</p>
              <h6 className="text-light">Closed</h6>
            </div>

            {/* Newsletter */}
            <div className="col-lg-3 col-md-6">
              <h4 className="text-white mb-4">Newsletter</h4>

              <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>

              <form onSubmit={handleNewsletterSubmit}>
                <div className="position-relative w-100 mt-3">
                  <input
                    className="form-control border-0 rounded-pill w-100 ps-4 pe-5"
                    type="email"
                    placeholder="Your email"
                    style={{ height: '48px' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn shadow-none position-absolute top-0 end-0 mt-1 me-2"
                  >
                    {loading ? '...' : <i className="fa fa-paper-plane text-primary fs-4"></i>}
                  </button>
                </div>
              </form>

              {message && (
                <p className="mt-2 text-white" role="status">
                  {message}
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
      {/* Footer End */}

      {/* Copyright Start */}
      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row">

            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; <a className="fw-medium text-light" href="#">Your Site Name</a>,
              All Right Reserved.
            </div>

            <div className="col-md-6 text-center text-md-end">
              Designed By{' '}
              <a className="fw-medium text-light" href="https://htmlcodex.com">
                HTML Codex
              </a>
              {' '}Distributed By{' '}
              <a className="fw-medium text-light" href="https://themewagon.com">
                ThemeWagon
              </a>
            </div>

          </div>
        </div>
      </div>
      {/* Copyright End */}

      {/* Back to Top */}
      <a href="#" className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top">
        <i className="bi bi-arrow-up"></i>
      </a>
    </>
  );
}
