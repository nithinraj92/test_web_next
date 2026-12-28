
'use client';

import { useEffect, useRef } from 'react';

export default function Testimonials() {
  const carouselRef = useRef(null);


  useEffect(() => {
    let $carousel = null;
    let cancelled = false;

    const initializeCarousel = async () => {
      try {
        const jqueryModule = await import('jquery');

        if (cancelled) return;

        const $ = jqueryModule.default;

        window.$ = $;
        window.jQuery = $;

        // Reuse the Owl Carousel script loaded by Projects.
        if (!$.fn.owlCarousel) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '/lib/owlcarousel/owl.carousel.min.js';

            script.onload = resolve;
            script.onerror = reject;

            document.body.appendChild(script);
          });
        }

        if (cancelled || !carouselRef.current) return;

        $carousel = $(carouselRef.current);

        if (!$carousel.hasClass('owl-loaded')) {
            $carousel.owlCarousel({
                autoplay: true,
                smartSpeed: 1000,
                margin: 25,
                loop: true,
                dots: true,
                nav: true,
                navText: [
                    '<i class="bi bi-chevron-left"></i>',
                    '<i class="bi bi-chevron-right"></i>'
                ],
                navElement: 'div',
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }
      } catch (error) {
        console.error('Testimonials carousel error:', error);
      }
    };

    initializeCarousel();

    return () => {
      cancelled = true;

      if ($carousel && $carousel.hasClass('owl-loaded')) {
        $carousel.trigger('destroy.owl.carousel');
      }
    };
  }, []);

  return (
    <div className="container-fluid py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container py-5">

        <div className="text-center text-md-start pb-5 pb-md-0 wow fadeInUp" data-wow-delay="0.1s"
            style={{"max-width" : "500px"}}>
            <p className="fs-5 fw-medium text-primary">Testimonial</p>
            <h1 className="display-5 mb-5">What Clients Say About Our Services!</h1>
        </div>

        <div className="owl-carousel testimonial-carousel" ref={carouselRef}>
            <div className="testimonial-item rounded p-4 p-lg-5 mb-5">
                <img className="mb-4" src="img/testimonial-1.jpg" alt=""/>
                <p className="mb-4">Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et
                    sit, sed stet lorem sit clita duo justo</p>
                <h5>Client Name</h5>
                <span className="text-primary">Profession</span>
            </div>
            <div className="testimonial-item rounded p-4 p-lg-5 mb-5">
                <img className="mb-4" src="img/testimonial-2.jpg" alt=""/>
                <p className="mb-4">Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et
                    sit, sed stet lorem sit clita duo justo</p>
                <h5>Client Name</h5>
                <span className="text-primary">Profession</span>
            </div>
            <div className="testimonial-item rounded p-4 p-lg-5 mb-5">
                <img className="mb-4" src="img/testimonial-3.jpg" alt=""/>
                <p className="mb-4">Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et
                    sit, sed stet lorem sit clita duo justo</p>
                <h5>Client Name</h5>
                <span className="text-primary">Profession</span>
            </div>
            <div className="testimonial-item rounded p-4 p-lg-5 mb-5">
                <img className="mb-4" src="img/testimonial-4.jpg" alt=""/>
                <p className="mb-4">Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et
                    sit, sed stet lorem sit clita duo justo</p>
                <h5>Client Name</h5>
                <span className="text-primary">Profession</span>
            </div>
        </div>

      </div>
    </div>
  );
}
