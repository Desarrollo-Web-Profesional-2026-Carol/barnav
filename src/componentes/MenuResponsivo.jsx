import { AnimatePresence, motion } from "motion/react"

const MenuResponsivo = ({ open, navbarLinks }) => {
    // Animación para el contenedor del menú
    const containerAnimation = {
        initial: { opacity: 0, y: -100 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -100 },
        transition: { duration: 0.3 }
    }

    // Animación para cada item del menú (primera nueva animación)
    const itemAnimation = {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.2 }
    }

    return (
        <AnimatePresence mode="wait">
            {open && (
                <motion.div 
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={containerAnimation}
                    className="absolute top-20 left-0 w-full h-screen z-20"
                >
                    <div className="text-xl font-semibold uppercase bg-primary text-white rounded-b-md py-7 m-6">
                        <ul className="flex flex-col justify-center items-center gap-10">
                            {navbarLinks.map((item, index) => (
                                <motion.li 
                                    key={item.id} 
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    variants={itemAnimation}
                                    transition={{ 
                                        delay: index * 0.1, // Segunda nueva animación
                                        duration: 0.3 
                                    }}
                                    className="hover:text-secondary cursor-pointer transition-colors text-2xl"
                                >
                                    {item.title}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default MenuResponsivo