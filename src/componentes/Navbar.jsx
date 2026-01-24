import React, { useState } from 'react';
import { navbarLinks } from '../data/data';
import { CiSearch } from "react-icons/ci";
import { MdMenu } from "react-icons/md";
import { FiLogIn } from "react-icons/fi";
import MenuResponsivo from './MenuResponsivo';
import snitchLogo from '../sources/snitch.png';

const Navbar = () => {
    const [abierto, setAbierto] = useState(false);
    
    // Filtrar "Login Mago" solo para el menú desktop
    const desktopLinks = navbarLinks.filter(item => item.name !== "login");

    return (
        <>
            <nav className="bg-primary-dark text-white shadow-lg border-b border-primary">
                <div className="container flex justify-between items-center py-4">
                    {/* Logo */}
                    <div className="flex items-center gap-4">
                        <img 
                            src={snitchLogo} 
                            alt="Golden Snitch Logo" 
                            className="h-20 w-20 object-contain animate-glow transition-transform duration-300 hover:scale-110" 
                            style={{ 
                                filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.7))',
                                WebkitFilter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.7))'
                            }}
                        />
                        
                        <div className="flex flex-col">
                            <span className="text-2xl md:text-3xl font-magic tracking-wider text-white leading-tight">
                                THE POTTER ARCHIVES
                            </span>
                            <span className="text-sm md:text-base text-gray-300 font-normal italic mt-1">
                                Hogwarts Library
                            </span>
                        </div>
                    </div>

                    {/* Menú de Navegación DESKTOP - SIN Login Mago */}
                    <div className="hidden md:block">
                        <ul className="flex items-center gap-6 text-gray-200">
                            {desktopLinks.map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={item.url}
                                        className="inline-block py-2 px-4 hover:text-accent hover:bg-primary/30 rounded-lg transition-all duration-300 font-medium"
                                    >
                                        {item.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sección de Búsqueda y Login - SOLO BOTÓN DE INGRESAR */}
                    <div className="flex items-center gap-6">
                        {/* Botón de búsqueda */}
                        <button 
                            className="text-2xl hover:bg-accent/20 hover:text-accent rounded-full p-2 duration-300 transition-all"
                            aria-label="Buscar"
                            title="Buscar"
                        >
                            <CiSearch />
                        </button>
                        
                        {/* Botón de Login SOLO en desktop */}
                        <div className="hidden md:block">
                            <a 
                                href="/login"
                                className="group relative flex items-center gap-3 font-semibold rounded-lg text-white bg-gradient-to-r from-accent to-accent/90 px-6 py-3 duration-300 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-accent/40 magic-shadow"
                            >
                                <FiLogIn className="text-xl group-hover:rotate-12 transition-transform duration-300" />
                                <span className="font-bold">Ingresar al Archivo</span>
                                
                                {/* Efecto de brillo */}
                                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                            </a>
                        </div>
                    </div>

                    {/* Menú Móvil - Botón hamburguesa */}
                    <div className="md:hidden">
                        <MdMenu 
                            onClick={() => setAbierto(!abierto)} 
                            className="text-4xl cursor-pointer text-accent hover:text-white transition-colors duration-300"
                        />
                    </div>
                </div>
            </nav>
            
            {/* MenuResponsivo CON Login Mago - pasa la función onClose */}
            <MenuResponsivo 
                open={abierto} 
                navbarLinks={navbarLinks} 
                onClose={() => setAbierto(false)} 
            />
        </>
    );
};

export default Navbar;