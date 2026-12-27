import { useEffect, useRef, useState } from "react";

// Shows a shimmer placeholder until the photo finishes loading
const SkeletonImage = ({ className = "", onLoad, ...props }) => {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      loading="lazy"
      decoding="async"
      {...props}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      className={`${className} ${loaded ? "" : "skeleton"}`}
    />
  );
};

export default SkeletonImage;
