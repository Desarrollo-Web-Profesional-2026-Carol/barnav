import { motion } from "framer-motion";
import { GiSpellBook, GiMagicSwirl, GiFire, GiWaterDrop, GiLeafSwirl } from "react-icons/gi";
import { FaShieldAlt, FaMagic, FaBolt, FaBookOpen, FaStar } from "react-icons/fa";

const Spells = () => {
    const spells = [
        { 
            name: "Expelliarmus", 
            type: "Defensa", 
            difficulty: "Intermedio", 
            description: "Desarma al oponente lanzando su varita lejos. Uno de los hechizos más utilizados en duelos.",
            icon: FaShieldAlt,
            color: "text-accent",
            pronunciation: "ex-PEL-lee-AR-mus",
            discovery: "Siglo XVII"
        },
        { 
            name: "Lumos", 
            type: "Utilidad", 
            difficulty: "Básico", 
            description: "Crea una luz brillante en la punta de la varita. Esencial para explorar lugares oscuros.",
            icon: FaBolt,
            color: "text-secondary",
            pronunciation: "LOO-mos",
            discovery: "Edad Media"
        },
        { 
            name: "Expecto Patronum", 
            type: "Defensa", 
            difficulty: "Avanzado", 
            description: "Conjura un Patronus, una manifestación de pensamientos felices que repele a los dementores.",
            icon: GiMagicSwirl,
            color: "text-accent",
            pronunciation: "ex-PEK-toh pa-TROH-num",
            discovery: "Antigüedad"
        },
        { 
            name: "Wingardium Leviosa", 
            type: "Encantamiento", 
            difficulty: "Básico", 
            description: "Hace levitar objetos. Requiere el movimiento correcto de la varita y pronunciación precisa.",
            icon: GiLeafSwirl,
            color: "text-secondary",
            pronunciation: "wing-GAR-dee-um leh-vee-OH-sa",
            discovery: "1544"
        },
        { 
            name: "Avada Kedavra", 
            type: "Maldición Imperdonable", 
            difficulty: "Avanzado", 
            description: "La maldición asesina. Emite un destello de luz verde y causa la muerte instantánea.",
            icon: GiFire,
            color: "text-accent",
            pronunciation: "ah-VAH-dah keh-DAH-vrah",
            discovery: "Siglo XV"
        },
        { 
            name: "Accio", 
            type: "Conjuro", 
            difficulty: "Intermedio", 
            description: "Atrae objetos hacia el lanzador. Muy útil para recuperar objetos a distancia.",
            icon: GiWaterDrop,
            color: "text-secondary",
            pronunciation: "AK-see-oh",
            discovery: "Siglo XVI"
        }
    ];

    const difficultyColors = {
        "Básico": "bg-primary text-accent",
        "Intermedio": "bg-accent text-primary-dark", 
        "Avanzado": "bg-accent-dark text-white"
    };

    const typeColors = {
        "Defensa": "border-blue-500/30",
        "Utilidad": "border-yellow-500/30",
        "Encantamiento": "border-green-500/30",
        "Maldición Imperdonable": "border-red-500/30",
        "Conjuro": "border-purple-500/30"
    };

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/magic-pattern.png')] opacity-10"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-4 mb-6">
                        <GiSpellBook className="text-6xl text-accent animate-float" />
                        <GiMagicSwirl className="text-6xl text-secondary animate-float" />
                    </div>
                    
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 font-magic">
                        <span className="text-gradient-magic">
                            COMPENDIO DE HECHIZOS
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Explora la colección completa de hechizos del mundo mágico. Cada hechizo incluye 
                        pronunciación, historia, efectos y nivel de dificultad para su aprendizaje.
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
                >
                    {[
                        { label: "Hechizos Totales", value: "127", icon: GiSpellBook, color: "text-accent" },
                        { label: "Tipos Diferentes", value: "8", icon: GiMagicSwirl, color: "text-secondary" },
                        { label: "Dificultad Básica", value: "42", icon: FaMagic, color: "text-accent" },
                        { label: "Hechizos Únicos", value: "19", icon: FaBookOpen, color: "text-secondary" }
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 * index + 0.3 }}
                            whileHover={{ scale: 1.05 }}
                            className="glass-effect rounded-xl p-6 text-center border border-primary magic-shadow-dark"
                        >
                            <stat.icon className={`text-4xl mb-3 mx-auto ${stat.color}`} />
                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Spells Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {spells.map((spell, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                            whileHover={{ y: -10 }}
                            className={`group relative rounded-2xl overflow-hidden bg-primary-dark border ${typeColors[spell.type] || 'border-primary'} hover:border-accent transition-all duration-500 magic-shadow-dark`}
                        >
                            {/* Spell Header */}
                            <div className="p-6 border-b border-primary">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-3 rounded-lg bg-primary ${spell.color} bg-opacity-20`}>
                                            <spell.icon className="text-2xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
                                                {spell.name}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-sm text-gray-400">{spell.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${difficultyColors[spell.difficulty]}`}>
                                        {spell.difficulty}
                                    </span>
                                </div>
                                
                                <div className="text-sm text-gray-400 italic">
                                    <div className="mb-1">Pronunciación: <span className="text-accent font-medium">{spell.pronunciation}</span></div>
                                    <div>Descubierto: <span className="text-secondary">{spell.discovery}</span></div>
                                </div>
                            </div>

                            {/* Spell Description */}
                            <div className="p-6">
                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    {spell.description}
                                </p>
                                
                                {/* Details */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">Movimiento de Varita:</span>
                                        <span className="text-accent">Suave hacia adelante</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">Color del Efecto:</span>
                                        <span className="text-accent">Rojo brillante</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400">Primer Uso Registrado:</span>
                                        <span className="text-secondary">Libro Estándar de Hechizos</span>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1">
                                            <FaStar className="text-yellow-400" />
                                            <span className="font-bold text-white">4.8</span>
                                        </div>
                                        <span className="text-sm text-gray-400">(320 reseñas)</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="p-6 border-t border-primary bg-primary/30">
                                <div className="flex items-center justify-between">
                                    <button className="text-sm px-4 py-2 rounded-lg bg-accent hover:bg-accent/90 text-primary-dark font-medium transition-all duration-300">
                                        Ver Detalles Completos
                                    </button>
                                    
                                    <button className="text-sm px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium transition-all duration-300">
                                        Agregar a Grimorio
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-center"
                >
                    <div className="inline-flex flex-col items-center gap-6">
                        <div className="text-gray-400">
                            Explora nuestra colección completa de hechizos organizados por tipo, dificultad y época.
                        </div>
                        
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-magic text-white font-bold rounded-xl text-lg magic-shadow hover-scale transition-all"
                        >
                            <span className="flex items-center gap-3">
                                <GiSpellBook className="text-xl" />
                                Explorar Todos los Hechizos (127)
                            </span>
                        </motion.button>
                        
                        <div className="text-sm text-gray-500">
                            Archivo actualizado con los últimos descubrimientos mágicos
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Spells;