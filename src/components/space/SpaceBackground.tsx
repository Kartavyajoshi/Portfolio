import React from "react";

export function SpaceBackground() {
  return (
    <>
      {/* Animated Starfield */}
      <div className="starfield" aria-hidden="true">
        <div className="stars-sm"></div>
        <div className="stars-md"></div>
        <div className="stars-lg"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
        <div className="shooting-star"></div>
      </div>

      {/* Nebula Gradient Blobs */}
      <div className="nebula-blob nebula-blob-1" aria-hidden="true"></div>
      <div className="nebula-blob nebula-blob-2" aria-hidden="true"></div>
      <div className="nebula-blob nebula-blob-3" aria-hidden="true"></div>
    </>
  );
}
