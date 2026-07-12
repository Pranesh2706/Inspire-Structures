import { useState } from "react";

function ImageWithLoader({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="image-wrapper">
      {!loaded && <div className="image-skeleton"></div>}

      <img
        src={src}
        alt={alt}
        className={loaded ? "loaded" : ""}
        onLoad={() => setLoaded(true)}
        loading="lazy"
      />
    </div>
  );
}

export default ImageWithLoader;
