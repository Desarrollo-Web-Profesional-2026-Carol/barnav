import { motion } from "framer-motion";
import { GiMagicGate, GiSpellBook, GiCastle } from "react-icons/gi";
import { FaHatWizard, FaBook, FaMap, FaGamepad, FaFlask, FaUser, FaTrophy } from "react-icons/fa";

const Home = () => {
    const features = [
        {
            icon: GiSpellBook,
            title: "Compendio de Hechizos",
            description: "Base de datos con más de 127 hechizos, filtrables por tipo, dificultad y efectos mágicos.",
            color: "text-accent",
            bg: "bg-primary-dark",
            delay: 0.1
        },
        {
            icon: FaHatWizard,
            title: "Archivo de Personajes",
            description: "Perfiles detallados de magos, brujas y criaturas mágicas con biografías completas.",
            color: "text-secondary",
            bg: "bg-primary",
            delay: 0.2
        },
        {
            icon: GiCastle,
            title: "Mapa Interactivo de Hogwarts",
            description: "Explora el castillo con ubicaciones clicables, salas secretas y lugares emblemáticos.",
            color: "text-accent",
            bg: "bg-primary-dark",
            delay: 0.3
        }
    ];

    const upcomingFeatures = [
        { icon: FaGamepad, title: "Juego de Memoria Mágica", color: "text-accent", bg: "bg-primary/30" },
        { icon: FaFlask, title: "Buscador de Pociones", color: "text-secondary", bg: "bg-accent/20" },
        { icon: FaUser, title: "Tu Perfil Mago", color: "text-accent", bg: "bg-primary/30" },
        { icon: FaTrophy, title: "Torneo de las Casas", color: "text-secondary", bg: "bg-accent/20" }
    ];

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-fish-skin.png')] opacity-10"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                {/* Hero Section */}
                <motion.div 
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ 
                            delay: 0.3,
                            type: "spring",
                            stiffness: 200
                        }}
                        className="inline-block mb-8"
                    >
                        <GiMagicGate className="text-7xl text-accent animate-float" />
                    </motion.div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        <span className="text-gradient-magic font-magic tracking-wider">
                            THE POTTER ARCHIVES
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-10">
                        El repositorio mágico más completo del mundo. Sumérgete en la magia, descubre secretos 
                        ancestrales y explora cada rincón del universo de Harry Potter.
                    </p>
                    
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-gradient-magic text-white font-bold rounded-xl text-lg magic-shadow hover:scale-105 transition-all"
                    >
                        <span className="flex items-center gap-3">
                            <GiSpellBook className="text-xl" />
                            Comenzar Exploración
                        </span>
                    </motion.button>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: feature.delay }}
                            whileHover={{ 
                                y: -10,
                                scale: 1.02,
                                transition: { type: "spring", stiffness: 300 }
                            }}
                            className={`group relative rounded-2xl overflow-hidden ${feature.bg} p-8 border border-primary hover:border-accent transition-all duration-500 magic-shadow-dark`}
                        >
                            <motion.div
                                initial={{ rotate: 0 }}
                                whileHover={{ rotate: 10 }}
                                className="mb-6"
                            >
                                <feature.icon className={`text-5xl ${feature.color}`} />
                            </motion.div>
                            
                            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">
                                {feature.title}
                            </h3>
                            
                            <p className="text-gray-300 leading-relaxed">
                                {feature.description}
                            </p>
                            
                            <motion.button
                                whileHover={{ x: 5 }}
                                className="mt-6 text-accent hover:text-secondary font-medium flex items-center gap-2"
                            >
                                Explorar
                                <span className="group-hover:translate-x-2 transition-transform">→</span>
                            </motion.button>
                        </motion.div>
                    ))}
                </div>

                {/* Upcoming Features */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-4 mb-10">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent"></div>
                        <h2 className="text-3xl font-bold text-white font-magic">PRÓXIMAMENTE</h2>
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent"></div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                        {upcomingFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 * index }}
                                whileHover={{ scale: 1.05 }}
                                className={`flex items-center gap-3 px-6 py-4 rounded-full ${feature.bg} border border-primary hover:border-accent/50 transition-all duration-300`}
                            >
                                <feature.icon className={`text-2xl ${feature.color}`} />
                                <span className={`font-medium ${feature.color}`}>{feature.title}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Home;