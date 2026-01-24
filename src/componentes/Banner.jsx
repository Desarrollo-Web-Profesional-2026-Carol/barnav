import { motion } from "framer-motion";
import { GiMagicGate, GiSpellBook, GiCastle } from "react-icons/gi";
import { FaHatWizard, FaMagic } from "react-icons/fa";

const Banner = () => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
                duration: 1,
                type: "spring",
                stiffness: 100
            }}
            className="relative overflow-hidden bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-white py-12 px-4 border-b border-accent"
        >
            {/* Efecto de partículas mágicas */}
            <div className="absolute inset-0">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-accent rounded-full"
                        initial={{ 
                            x: Math.random() * 100 + 'vw',
                            y: Math.random() * 100 + 'vh',
                            opacity: 0
                        }}
                        animate={{ 
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.1
                        }}
                    />
                ))}
            </div>

            <div className="container relative z-10 mx-auto text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                        delay: 0.3,
                        type: "spring",
                        stiffness: 200
                    }}
                    className="inline-flex items-center gap-4 mb-6"
                >
                    <GiMagicGate className="text-5xl text-accent animate-float" />
                    <GiSpellBook className="text-5xl text-secondary animate-float" />
                    <GiCastle className="text-5xl text-accent animate-float" />
                </motion.div>

                <motion.h2 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-4xl md:text-5xl font-bold mb-4 font-magic"
                >
                    <span className="text-gradient-magic">THE POTTER ARCHIVES</span>
                </motion.h2>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
                >
                    El compendio definitivo del universo mágico. Explora hechizos, personajes, 
                    cursos mágicos y secretos de Hogwarts con interacciones mágicas.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    <button className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent/90 text-primary-dark font-semibold rounded-lg transition-all duration-300 hover-scale magic-shadow">
                        <FaMagic className="text-lg" />
                        Comenzar Exploración
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 glass-effect hover:bg-primary/50 text-white font-semibold rounded-lg transition-all duration-300 hover-scale border border-accent">
                        <FaHatWizard className="text-lg" />
                        Ver Tutorial
                    </button>
                </motion.div>
            </div>

            {/* Efecto de onda en la parte inferior */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-accent to-transparent animate-shimmer"></div>
        </motion.div>
    )
}

export default Banner;