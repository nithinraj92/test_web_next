'use client';

import { useState } from 'react';

export default function VideoModal() {
  const [isOpen, setIsOpen] = useState(false);

  const videoUrl = 'https://www.youtube.com/embed/DWRcNpR6Kdc?autoplay=1';

  return (
    <>
      {/* Video Play Button */}
      <button
        type="button"
        className="btn-play"
        onClick={() => setIsOpen(true)}
      >
        <span></span>
      </button>

      {/* Video Modal */}
      {isOpen && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">GrowMark Video</h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setIsOpen(false)}
                ></button>
              </div>

              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={videoUrl}
                    title="GrowMark YouTube Video"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}