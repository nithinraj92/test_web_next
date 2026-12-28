import VideoModal from '@/components/VideoModal';
export default function About() {
  return (
    <>
    <div className="container-xxl about mb-5" style={{'margin-top': '6rem'}}>
        <div className="container">
            <div className="row g-0">
                <div className="col-lg-6">
                    <div className="h-100 d-flex align-items-center justify-content-center" style={{'min-height': '300px'}}>
                        <VideoModal />
                    </div>
                </div>
                <div className="col-lg-6 pt-lg-5 wow fadeIn" data-wow-delay="0.5s">
                    <div className="bg-white rounded-top p-5 mt-lg-5">
                        <p className="fs-5 fw-medium text-primary">About Us</p>
                        <h1 className="display-6 mb-4">The Best Marketing Agency to Improve Your Business</h1>
                        <p className="mb-4">Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet
                            diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo</p>
                        <div className="row g-5 pt-2 mb-5">
                            <div className="col-sm-6">
                                <img className="img-fluid mb-4" src="img/icon/icon-5.png" alt=""/>
                                <h5 className="mb-3">Managed Services</h5>
                                <span>Clita erat ipsum et lorem et sit sed stet lorem</span>
                            </div>
                            <div className="col-sm-6">
                                <img className="img-fluid mb-4" src="img/icon/icon-2.png" alt=""/>
                                <h5 className="mb-3">Dedicated Experts</h5>
                                <span>Clita erat ipsum et lorem et sit sed stet lorem</span>
                            </div>
                        </div>
                        <a className="btn btn-primary rounded-pill py-3 px-5" href="">Explore More</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div className="container-xxl py-5">
        <div className="container">
            <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{'max-width': '500px'}}>
                <p className="fs-5 fw-medium text-primary">Our Team</p>
                <h1 className="display-5 mb-5">Our Expert People Ready to Help You</h1>
            </div>
            <div className="row g-4">
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="team-item rounded overflow-hidden pb-4">
                        <img className="img-fluid mb-4" src="img/team-1.jpg" alt=""/>
                        <h5>Alex Robin</h5>
                        <span className="text-primary">Founder & CEO</span>
                        <ul className="team-social">
                            <li><a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-twitter"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-linkedin-in"></i></a></li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                    <div className="team-item rounded overflow-hidden pb-4">
                        <img className="img-fluid mb-4" src="img/team-2.jpg" alt=""/>
                        <h5>Adam Crew</h5>
                        <span className="text-primary">Co Founder</span>
                        <ul className="team-social">
                            <li><a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-twitter"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-linkedin-in"></i></a></li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                    <div className="team-item rounded overflow-hidden pb-4">
                        <img className="img-fluid mb-4" src="img/team-3.jpg" alt=""/>
                        <h5>Boris Johnson</h5>
                        <span className="text-primary">Executive Manager</span>
                        <ul className="team-social">
                            <li><a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-twitter"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-linkedin-in"></i></a></li>
                        </ul>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="team-item rounded overflow-hidden pb-4">
                        <img className="img-fluid mb-4" src="img/team-4.jpg" alt=""/>
                        <h5>Robert Jordan</h5>
                        <span className="text-primary">Digital Marketer</span>
                        <ul className="team-social">
                            <li><a className="btn btn-square" href=""><i className="fab fa-facebook-f"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-twitter"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-instagram"></i></a></li>
                            <li><a className="btn btn-square" href=""><i className="fab fa-linkedin-in"></i></a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}