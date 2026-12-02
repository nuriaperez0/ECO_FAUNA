import { VIDEOS_LIST } from '../data/videos.js';

export default function VideosSection() {
  return (
    <section id="videos" className="videos-section">
      <div className="container">
        <div className="section-header">
          <svg className="section-header-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z" />
          </svg>
          <h2 className="section-title">Videos: Consecuencias de la Contaminación en los Animales</h2>
          <div className="section-line" aria-hidden="true" />
        </div>

        <p className="videos-intro">
          Mira estos tres videos educativos de YouTube para comprender cómo la contaminación por
          plásticos, desechos tóxicos y residuos en ríos y mares afecta gravemente la vida de los
          animales y sus ecosistemas.
        </p>

        <div className="videos-grid">
          {VIDEOS_LIST.map((video) => (
            <article key={video.id} className="video-card">
              <div className="video-frame">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="video-body">
                <span className="video-tag">{video.tag}</span>
                <h3 className="video-title">{video.title}</h3>
                <p className="video-desc">{video.description}</p>
                <a
                  href={video.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-link"
                >
                  Ver en YouTube ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
