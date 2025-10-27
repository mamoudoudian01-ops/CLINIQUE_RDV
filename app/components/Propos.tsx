import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Propos = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      {/* --- Titre --- */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-2 text-primary">
          À propos
        </h1>
        <p className="text-gray-600 text-lg">
          Découvrez notre mission et notre engagement éducatif.
        </p>
      </div>

      {/* --- Contenu principal --- */}
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl bg-base-200 shadow-lg rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300">
        
        {/* Texte */}
        <div className="lg:w-1/2 p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Notre vision
          </h2>
          <p className="text-gray-700 text-justify leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto soluta tempore molestiae 
            consequuntur labore illo dignissimos placeat quisquam natus consectetur maiores, possimus,
            doloremque itaque quod deserunt, quis quidem ipsa exercitationem. Notre objectif est de
            créer un espace éducatif innovant et accessible à tous.
          </p>

          {/* Réseaux sociaux */}
          <div className="flex gap-6 mt-6">
            <a
              href="https://facebook.com"
              target="_blank"
              className="text-gray-600 hover:text-blue-600 transition-all duration-300"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="text-gray-600 hover:text-sky-500 transition-all duration-300"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="text-gray-600 hover:text-pink-500 transition-all duration-300"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="text-gray-600 hover:text-blue-700 transition-all duration-300"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 flex justify-center p-6 bg-base-100">
          <img
            src="/assets/docteur.png"
            alt="Docteur"
            className="w-80 h-auto object-contain rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Propos;
