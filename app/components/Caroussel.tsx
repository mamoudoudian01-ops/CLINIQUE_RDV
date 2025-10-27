"use client"
import React, { useState } from "react";

const images = [
  "/assets/docteur.png",
    "/assets/docteur.png",
      "/assets/docteur.png",
 
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-lg mt-10">
      {/* Images */}
      <div className="flex transition-transform duration-700"
        style={{ transform: `translateX(-${current * 100}%)` }}>
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`slide-${index}`}
            className="w-96 object-cover flex-shrink-0"
          />
        ))}
      </div>

      {/* Boutons gauche/droite */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800/60 text-white p-2 rounded-full hover:bg-gray-900 transition"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800/60 text-white p-2 rounded-full hover:bg-gray-900 transition"
      >
        ❯
      </button>

      {/* Points de navigation */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current ? "bg-blue-600 scale-125" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Carousel;
