import { AnimatePresence, motion } from "framer-motion";

const MenuResponsivo = ({ open, navbarLinks, onClose }) => {
    // Función para cerrar el menú al hacer clic en un enlace o overlay
    const handleClose = () => {
        if (onClose) {
            onClose();
        }
    };

    // Animación para el overlay con transparencia
    const overlayAnimation = {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3, ease: "easeInOut" }
    };

    // Animación para el panel del menú (desliza desde arriba)
    const panelAnimation = {
        initial: { y: "-100%", opacity: 0 },
        animate: { 
            y: 0, 
            opacity: 1,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 200,
                mass: 0.8
            }
        },
        exit: { 
            y: "-100%", 
            opacity: 0,
            transition: {
                duration: 0.25,
                ease: "easeIn"
            }
        }
    };

    // Animación escalonada para los items (entrada uno por uno)
    const itemContainerAnimation = {
        animate: {
            transition: {
                staggerChildren: 0.07,
                delayChildren: 0.15
            }
        }
    };

    // Animación individual para cada item
    const itemAnimation = {
        initial: { 
            opacity: 0, 
            x: -40,
            scale: 0.85,
            filter: "blur(4px)"
        },
        animate: { 
            opacity: 1, 
            x: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 18,
                stiffness: 120,
                mass: 0.7
            }
        },
        exit: { 
            opacity: 0, 
            x: -30,
            filter: "blur(4px)",
            transition: { 
                duration: 0.2,
                ease: "easeInOut"
            }
        }
    };

    // Animación para el separador entre items
    const separatorAnimation = {
        initial: { scaleX: 0, opacity: 0 },
        animate: { 
            scaleX: 1, 
            opacity: 1,
            transition: { 
                duration: 0.4, 
                delay: 0.25,
                ease: "easeOut"
            }
        }
    };

    // Animación para el encabezado del menú
    const headerAnimation = {
        initial: { opacity: 0, y: -20 },
        animate: { 
            opacity: 1, 
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut",
                delay: 0.1
            }
        }
    };

    // Animación para el pie del menú
    const footerAnimation = {
        initial: { opacity: 0, y: 20 },
        animate: { 
            opacity: 1, 
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut",
                delay: 0.6
            }
        }
    };

    // Animación para el botón de cerrar
    const closeButtonAnimation = {
        initial: { opacity: 0, rotate: -90, scale: 0.5 },
        animate: { 
            opacity: 1, 
            rotate: 0, 
            scale: 1,
            transition: {
                type: "spring",
                damping: 15,
                stiffness: 150,
                delay: 0.4
            }
        },
        whileHover: { 
            rotate: 90, 
            scale: 1.1,
            transition: { duration: 0.3 }
        },
        whileTap: { scale: 0.9 }
    };

    return (
        <AnimatePresence mode="wait">
            {open && (
                <>
                    {/* Overlay con transparencia y blur - se cierra al hacer clic */}
                    <motion.div
                        key="overlay"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={overlayAnimation}
                        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md"
                        onClick={handleClose}
                    />
                    
                    {/* Panel del menú */}
                    <motion.div
                        key="menu-panel"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={panelAnimation}
                        className="fixed top-0 left-0 w-full h-full z-50 overflow-hidden"
                    >
                        {/* Fondo con gradiente y transparencia */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary-dark/92 to-primary/95 backdrop-blur-xl" />
                        
                        {/* Efecto de partículas mágicas sutiles */}
                        <div className="absolute inset-0 overflow-hidden">
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ 
                                        opacity: [0, 0.3, 0],
                                        scale: [0, 1, 0],
                                        x: [0, Math.random() * 100 - 50],
                                        y: [0, Math.random() * 100 - 50]
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: i * 0.5,
                                        ease: "easeInOut"
                                    }}
                                    className="absolute w-1 h-1 bg-accent rounded-full"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                    }}
                                />
                            ))}
                        </div>
                        
                        {/* Patrón decorativo sutil simplificado */}
                        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,rgba(255,215,0,0.05)_0%,transparent_50%)]" />
                        
                        <div className="relative h-full flex flex-col">
                            {/* Encabezado del menú */}
                            <motion.div 
                                variants={headerAnimation}
                                initial="initial"
                                animate="animate"
                                className="pt-28 pb-10 px-6 border-b border-white/10"
                            >
                                <div className="flex flex-col items-center">
                                    <motion.h3 
                                        className="text-3xl md:text-4xl font-magic text-center text-white mb-3 tracking-wider"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        THE POTTER ARCHIVES
                                    </motion.h3>
                                    <motion.p 
                                        className="text-accent text-center text-sm italic mb-2"
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        Portal Mágico de Navegación
                                    </motion.p>
                                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full mt-2" />
                                </div>
                            </motion.div>
                            
                            {/* Lista de enlaces */}
                            <motion.ul 
                                variants={itemContainerAnimation}
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                className="flex-1 px-4 md:px-8 py-8 overflow-y-auto max-h-[60vh]"
                            >
                                {navbarLinks.map((item, index) => (
                                    <motion.li 
                                        key={item.id}
                                        variants={itemAnimation}
                                        className="relative group"
                                        whileHover={{ 
                                            x: 5,
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <a
                                            href={item.url}
                                            onClick={handleClose}
                                            className="flex items-center justify-between py-6 px-4 md:px-6 rounded-xl hover:bg-white/5 transition-all duration-300 group"
                                        >
                                            {/* Número con estilo mágico */}
                                            <div className="flex items-center">
                                                <span className="text-accent/80 text-lg font-mono mr-4 md:mr-6 group-hover:text-accent transition-colors duration-300 font-bold">
                                                    {String(index + 1).padStart(2, '0')}
                                                </span>
                                                
                                                {/* Texto del enlace */}
                                                <span className="flex-1 text-2xl md:text-3xl font-medium tracking-wide group-hover:translate-x-3 transition-transform duration-300 text-white group-hover:text-accent">
                                                    {item.title}
                                                </span>
                                            </div>
                                            
                                            {/* Icono de flecha mágica */}
                                            <motion.span 
                                                className="text-accent opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                whileHover={{ scale: 1.2, rotate: 5 }}
                                            >
                                                <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </motion.span>
                                        </a>
                                        
                                        {/* Separador animado con efecto de luz */}
                                        {index < navbarLinks.length - 1 && (
                                            <motion.div 
                                                initial="initial"
                                                animate="animate"
                                                variants={separatorAnimation}
                                                className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6 my-2 relative"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent blur-[1px]" />
                                            </motion.div>
                                        )}
                                    </motion.li>
                                ))}
                            </motion.ul>
                            
                            {/* Pie del menú */}
                            <motion.div 
                                variants={footerAnimation}
                                initial="initial"
                                animate="animate"
                                className="p-6 border-t border-white/10 bg-gradient-to-t from-black/30 to-transparent"
                            >
                                <div className="text-center text-white/70">
                                    <p className="text-sm md:text-base italic mb-2">«La felicidad se puede encontrar hasta en los más oscuros momentos, si somos capaces de usar bien la luz»</p>
                                    <div className="flex items-center justify-center gap-4 mt-4">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-yellow-500 animate-pulse" />
                                        <p className="text-xs md:text-sm">Acceso mágico verificado • {new Date().getFullYear()}</p>
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-accent animate-pulse" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        
                        {/* Botón para cerrar con animación */}
                        <motion.button
                            variants={closeButtonAnimation}
                            initial="initial"
                            animate="animate"
                            whileHover="whileHover"
                            whileTap="whileTap"
                            onClick={handleClose}
                            className="absolute top-8 right-6 md:top-10 md:right-10 z-50 p-3 rounded-full bg-gradient-to-br from-white/15 to-white/5 hover:from-white/25 hover:to-white/15 backdrop-blur-xl border border-white/20 shadow-2xl transition-all duration-300 group"
                            aria-label="Cerrar menú"
                        >
                            <motion.div
                                className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0 opacity-0 group-hover:opacity-100"
                                animate={{ 
                                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                                }}
                                transition={{ 
                                    duration: 2, 
                                    repeat: Infinity,
                                    ease: "linear" 
                                }}
                            />
                            <svg className="relative w-6 h-6 md:w-7 md:h-7 text-white group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </motion.button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default MenuResponsivo;