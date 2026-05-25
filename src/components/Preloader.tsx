export default function Preloader() {
  return (
    <div className="loader" id="loader" aria-label="Loading Morya Lodging" role="status">
      <div className="loader-inner">
        <div className="loader-image">
          <img
            src="/images/logo.webp"
            alt="Morya Lodging Loading"
            className="loader-image-img"
            width="72"
            height="72"
            fetchPriority="high"
          />
        </div>
        <div className="loader-text">Morya Lodging</div>
        <div className="loader-sub">Preparing your experience...</div>
        <div className="loader-bar">
          <div className="loader-bar-fill"></div>
        </div>
      </div>
    </div>
  );
}
