import { motion } from "framer-motion";
import { GiMagicGate, GiSpellBook, GiCastle, GiArchiveResearch } from "react-icons/gi";
import { FaReact, FaCss3Alt, FaDatabase, FaMagic } from "react-icons/fa";

const About = () => {
    const features = [
        {
            icon: GiSpellBook,
            title: "Base de Hechizos Completa",
            description: "Más de 127 hechizos documentados con efectos, pronunciaciones y dificultades.",
            color: "text-accent"
        },
        {
            icon: GiArchiveResearch,
            title: "Archivo de Personajes",
            description: "Perfiles completos de todos los magos, brujas y criaturas mágicas.",
            color: "text-secondary"
        },
        {
            icon: GiCastle,
            title: "Mapa Interactivo",
            description: "Hogwarts explorable con ubicaciones clicables y descripciones detalladas.",
            color: "text-accent"
        },
        {
            icon: FaMagic,
            title: "Herramientas Mágicas",
            description: "Calculadora de pociones, creador de varitas y asignador de casas.",
            color: "text-secondary"
        }
    ];

    const technologies = [
        { icon: FaReact, name: "React", color: "text-accent" },
        { icon: FaCss3Alt, name: "Tailwind CSS", color: "text-secondary" },
        { icon: GiMagicGate, name: "Framer Motion", color: "text-accent" },
        { icon: FaDatabase, name: "Potter API", color: "text-secondary" }
    ];

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/old-wall.png')] opacity-10"></div>
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-4 mb-6">
                        <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent"></div>
                        <GiMagicGate className="text-5xl text-accent animate-float" />
                        <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent"></div>
                    </div>
                    
                    <h2 className="text-5xl font-bold mb-6 font-magic">
                        <span className="text-gradient-magic">
                            SOBRE EL ARCHIVO
                        </span>
                    </h2>
                    
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Un proyecto creado por fans para preservar y organizar todo el conocimiento 
                        del universo mágico de Harry Potter.
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-4xl mx-auto mb-20"
                >
                    <div className="glass-effect rounded-2xl p-8 md:p-12 border border-primary">
                        <h3 className="text-3xl font-bold mb-6 text-accent flex items-center gap-3">
                            <GiSpellBook className="text-accent" />
                            Nuestra Misión
                        </h3>
                        
                        <div className="space-y-4">
                            <p className="text-lg text-gray-300 leading-relaxed">
                                The Potter Archives nace de la pasión por el mundo mágico creado por J.K. Rowling. 
                                Nuestro objetivo es crear el repositorio más completo y accesible para fans de todo el mundo.
                            </p>
                            
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Desde los hechizos más básicos hasta las historias más oscuras, nuestro archivo 
                                busca ser la fuente definitiva para todos los magos y brujas que deseen profundizar 
                                en el conocimiento mágico.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Features Grid */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                            whileHover={{ y: -5 }}
                            className="group bg-primary-dark/60 backdrop-blur-sm rounded-xl p-6 border border-primary hover:border-accent transition-all duration-300 magic-shadow-dark"
                        >
                            <div className="mb-4">
                                <feature.icon className={`text-4xl ${feature.color} group-hover:scale-110 transition-transform duration-300`} />
                            </div>
                            
                            <h4 className="text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors">
                                {feature.title}
                            </h4>
                            
                            <p className="text-gray-400 text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Technologies */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mb-16"
                >
                    <h3 className="text-3xl font-bold mb-10 text-center text-accent">
                        Tecnología Mágica
                    </h3>
                    
                    <div className="flex flex-wrap justify-center gap-8">
                        {technologies.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ 
                                    delay: 0.1 * index,
                                    type: "spring",
                                    stiffness: 200
                                }}
                                whileHover={{ scale: 1.1 }}
                                className="flex flex-col items-center gap-3"
                            >
                                <div className="p-4 rounded-xl bg-primary-dark/50 border border-primary">
                                    <tech.icon className={`text-5xl ${tech.color}`} />
                                </div>
                                <span className="font-medium text-gray-300">{tech.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Quote */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <div className="relative">
                        <GiSpellBook className="absolute -top-6 -left-6 text-3xl text-accent/30" />
                        <GiCastle className="absolute -bottom-6 -right-6 text-3xl text-secondary/30" />
                        
                        <blockquote className="text-2xl italic text-gray-300 mb-4 p-8 border border-accent/20 rounded-2xl bg-gradient-to-r from-primary-dark/50 to-primary/20">
                            "La magia no se encuentra solo en los hechizos y pociones, 
                            sino en la pasión de quienes preservan sus secretos."
                        </blockquote>
                        
                        <p className="text-accent font-medium font-magic">
                            — Los Archivistas
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;