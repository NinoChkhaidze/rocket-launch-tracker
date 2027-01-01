import { useState } from "react";

// A photo that falls back to a plain dark block when the image is missing or broken.
function Photo({ src, alt, className = "", ...rest }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return <div className={`photo photo--empty ${className}`} role="img" aria-label={`No photo: ${alt}`} />;
  }

  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      {...rest}
    />
  );
}

export default Photo;
