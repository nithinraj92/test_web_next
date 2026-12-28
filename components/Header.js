
import Link from 'next/link';

export default function Header() {
  return (
    <>
      {/* Topbar Start */}
      <div className="container-fluid bg-primary text-white d-none d-lg-flex">
        <div className="container py-3">
            <div className="d-flex align-items-center">
                <a href="index.html">
                    <h2 className="text-white fw-bold m-0">GrowMark</h2>
                </a>
                <div className="ms-auto d-flex align-items-center">
                    <small className="ms-4"><i className="fa fa-map-marker-alt me-3"></i>123 Street, New York, USA</small>
                    <small className="ms-4"><i className="fa fa-envelope me-3"></i>info@example.com</small>
                    <small className="ms-4"><i className="fa fa-phone-alt me-3"></i>+012 345 67890</small>
                    <div className="ms-3 d-flex">
                        <a className="btn btn-sm-square btn-light text-primary rounded-circle ms-2" href=""><i
                                className="fab fa-facebook-f"></i></a>
                        <a className="btn btn-sm-square btn-light text-primary rounded-circle ms-2" href=""><i
                                className="fab fa-twitter"></i></a>
                        <a className="btn btn-sm-square btn-light text-primary rounded-circle ms-2" href=""><i
                                className="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
      {/* Topbar End */}

      {/* Navbar Start */}
      <div className="container-fluid bg-white sticky-top">
        <div className="container">
            <nav className="navbar navbar-expand-lg bg-white navbar-light p-lg-0">
                <Link href="/" className="navbar-brand d-lg-none">
                    <h1 className="fw-bold m-0">GrowMark</h1>
                </Link>
                <button type="button" className="navbar-toggler me-0" data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarCollapse">
                    <div className="navbar-nav">
                        <Link href="/" className="nav-item nav-link active">Home</Link>
                        <Link href="/about" className="nav-item nav-link">About</Link>
                        <Link href="/service" className="nav-item nav-link">Services</Link>
                        <Link href="/project" className="nav-item nav-link">Projects</Link>
                        <div className="nav-item dropdown">
                            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                            <div className="dropdown-menu bg-light rounded-0 rounded-bottom m-0">
                                <a href="feature.html" className="dropdown-item">Features</a>
                                <a href="team.html" className="dropdown-item">Our Team</a>
                                <a href="testimonial.html" className="dropdown-item">Testimonial</a>
                                <a href="quote.html" className="dropdown-item">Quotation</a>
                                <a href="404.html" className="dropdown-item">404 Page</a>
                            </div>
                        </div>
                        <Link href="/contact" className="nav-item nav-link">Contact</Link>
                    </div>
                    <div className="ms-auto d-none d-lg-block">
                        <a href="" className="btn btn-primary rounded-pill py-2 px-3">Get A Quote</a>
                    </div>
                </div>
            </nav>
        </div>
    </div>
      {/* Navbar End */}
    </>
  );
}
