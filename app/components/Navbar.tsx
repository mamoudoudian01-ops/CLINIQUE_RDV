import React from "react";

import Link from "next/link";


const Navbar = () => {
  return (
    <>
      {/* --- NAVBAR --- */}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
             
              <li><a>Item 2</a></li>
              <li><a>Item 3</a></li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Student</a>
        </div>
        <div className=" flex justify-between gap-4">
            <Link href={"/dashbord"} className="btn ">tableau de bord</Link>
             <Link href={"/ajout"}  className="btn ">Patients</Link>
              <Link href={"docteur"}  className="btn ">Docteur</Link>
        </div>


        <div className="navbar-end">
          <a className="btn">se connecter</a>
        </div>
      </div>

      {/* --- SECTION D'ACCUEIL --- */}
      <div className="flex flex-col lg:flex-row items-center justify-between p-10 lg:p-20">
        {/* Texte à gauche */}
        <div className="lg:w-1/2 mb-10 lg:mb-0">
          <h1 className="text-4xl font-bold mb-6 leading-tight">
            Bienvenu dans l'espace de sante
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum
            adipisci eos praesentium quo magni harum sint ullam beatae ex
            quaerat soluta, fugit excepturi debitis ut minima dicta officiis
            earum assumenda.
          </p>
        <Link
  href={"/ajout"}
  className="btn btn-primary shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
>
  Commencer
</Link>
        </div>

        {/* Image à droite */}
        <div className="lg:w-1/2 flex justify-center">
        <img src="/assets/docteur.png" alt="Docteur"  className="w-72 h-auto object-contain rounded-xl shadow-md" />
        
      
        </div>
      </div>
       
    </>
  );
};

export default Navbar;
