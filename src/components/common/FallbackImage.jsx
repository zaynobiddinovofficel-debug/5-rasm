import React, { useState } from 'react';

const placeholder =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="%23f9f4ea"/><rect width="600" height="400" fill="url(%23g)"/><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23f6c452" stop-opacity="0.35"/><stop offset="100%" stop-color="%2312141b" stop-opacity="0.65"/></linearGradient></defs><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Manrope,Arial" font-size="32" fill="%2312141b">Rayhon</text></svg>';

const FallbackImage = ({ src, alt, className }) => {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => setImgSrc(placeholder)}
      loading="lazy"
    />
  );
};

export default FallbackImage;
