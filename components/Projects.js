
'use client';

import { useEffect, useRef } from 'react';

export default function Projects() {
  const carouselRef = useRef(null);

  useEffect(() => {
    let $carousel = null;
    let cancelled = false;

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const existingScript = document.querySelector(
          `script[src="${src}"]`
        );

        if (existingScript) {
          if (existingScript.dataset.loaded === 'true') {
            resolve();
            return;
          }

          existingScript.addEventListener('load', resolve, { once: true });
          existingScript.addEventListener(
            'error',
            () => reject(new Error(`Failed to load ${src}`)),
            { once: true }
          );
          return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.async = true;

        script.onload = () => {
          script.dataset.loaded = 'true';
          resolve();
        };

        script.onerror = () => reject(
          new Error(`Failed to load ${src}`)
        );

        document.body.appendChild(script);
      });

    const initializePlugins = async () => {
      try {
        // 1. Load jQuery
        const jqueryModule = await import('jquery');

        if (cancelled) return;

        const $ = jqueryModule.default;

        window.$ = $;
        window.jQuery = $;

        // 2. Load original Owl Carousel
        await loadScript('/lib/owlcarousel/owl.carousel.min.js');

        if (cancelled) return;

        // 3. Load original Lightbox
        await loadScript('/lib/lightbox/js/lightbox.min.js');

        if (cancelled) return;

        // 4. Configure Lightbox
        if (window.lightbox) {
          window.lightbox.option({
            resizeDuration: 200,
            wrapAround: true,
            albumLabel: 'Image %1 of %2'
          });
        }

        // 5. Initialize Owl Carousel
        if (carouselRef.current) {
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
        }
      } catch (error) {
        console.error('Projects plugin initialization failed:', error);
      }
    };

    initializePlugins();

    return () => {
      cancelled = true;

      if ($carousel && $carousel.hasClass('owl-loaded')) {
        $carousel.trigger('destroy.owl.carousel');
      }
    };
  }, []);

  return (
    <div className="container-fluid py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="text-center text-md-start pb-5 pb-md-0 wow fadeInUp" data-wow-delay="0.1s">
                <p className="fs-5 fw-medium text-primary">Our Projects</p>
                <h1 className="display-5 mb-5">We've Done Lot's of Awesome Projects</h1>
            </div>

        {/* Owl Carousel */}
        <div
          className="owl-carousel project-carousel"
          ref={carouselRef}
        >
          <div className="project-item mb-5">
                <div className="position-relative">
                    <img className="img-fluid" src="img/project-1.jpg" alt=""/>
                    <div className="project-overlay">
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href="img/project-1.jpg"
                            data-lightbox="project"><i className="fa fa-eye"></i></a>
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href=""><i
                                className="fa fa-link"></i></a>
                    </div>
                </div>
                <div className="p-4">
                    <a className="d-block h5" href="">Data Analytics & Insights</a>
                    <span>Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem</span>
                </div>
            </div>
            <div className="project-item mb-5">
                <div className="position-relative">
                    <img className="img-fluid" src="img/project-2.jpg" alt=""/>
                    <div className="project-overlay">
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href="img/project-2.jpg"
                            data-lightbox="project"><i className="fa fa-eye"></i></a>
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href=""><i
                                className="fa fa-link"></i></a>
                    </div>
                </div>
                <div className="p-4">
                    <a className="d-block h5" href="">Marketing Content Strategy</a>
                    <span>Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem</span>
                </div>
            </div>
            <div className="project-item mb-5">
                <div className="position-relative">
                    <img className="img-fluid" src="img/project-3.jpg" alt=""/>
                    <div className="project-overlay">
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href="img/project-3.jpg"
                            data-lightbox="project"><i className="fa fa-eye"></i></a>
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href=""><i
                                className="fa fa-link"></i></a>
                    </div>
                </div>
                <div className="p-4">
                    <a className="d-block h5" href="">Business Target Market</a>
                    <span>Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem</span>
                </div>
            </div>
            <div className="project-item mb-5">
                <div className="position-relative">
                    <img className="img-fluid" src="img/project-4.jpg" alt=""/>
                    <div className="project-overlay">
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href="img/project-4.jpg"
                            data-lightbox="project"><i className="fa fa-eye"></i></a>
                        <a className="btn btn-lg-square btn-light rounded-circle m-1" href=""><i
                                className="fa fa-link"></i></a>
                    </div>
                </div>
                <div className="p-4">
                    <a className="d-block h5" href="">Social Marketing Strategy</a>
                    <span>Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem</span>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
