import { motion } from "framer-motion";
import { GiMagicGate, GiSpellBook, GiCastle } from "react-icons/gi";
import { FaHatWizard, FaHeart, FaStar, FaBookDead, FaUserTie } from "react-icons/fa";

const Characters = () => {
    const characters = [
        { 
            name: "Harry Potter", 
            house: "Gryffindor", 
            role: "Estudiante", 
            actor: "Daniel Radcliffe",
            image: "https://www.ecured.cu/images/thumb/3/3b/Harry_potter_personaje.jpg/260px-Harry_potter_personaje.jpg",
            description: "El niño que vivió, famoso por derrotar a Lord Voldemort en múltiples ocasiones.",
            spells: 15,
            rating: 4.9
        },
        { 
            name: "Hermione Granger", 
            house: "Gryffindor", 
            role: "Estudiante", 
            actor: "Emma Watson",
            image: "https://i.pinimg.com/736x/54/8f/8c/548f8caccaec786f7ba008a3cc1edcf5.jpg",
            description: "La bruja más inteligente de su generación, conocida por su conocimiento enciclopédico.",
            spells: 22,
            rating: 4.8
        },
        { 
            name: "Albus Dumbledore", 
            house: "Gryffindor", 
            role: "Director", 
            actor: "Michael Gambon",
            image: "https://contentful.harrypotter.com/usf1vwtuqyxm/1dmmUJzpRcWaUmMOCu8QwO/7e013145694566076d47fd004fd604c2/AlbusDumbledore_WB_F6_DumbledoreSittingInChair_Promo_080615_Port.jpg",
            description: "Considerado el mago más poderoso de su tiempo y gran mentor de Harry Potter.",
            spells: 38,
            rating: 4.9
        },
        { 
            name: "Severus Snape", 
            house: "Slytherin", 
            role: "Profesor", 
            actor: "Alan Rickman",
            image: "https://files.mormonsud.org/wp-content/uploads/2019/05/severus-snape.jpg",
            description: "Profesor de Pociones y posteriormente de Defensa Contra las Artes Oscuras.",
            spells: 28,
            rating: 4.7
        },
        { 
            name: "Luna Lovegood", 
            house: "Ravenclaw", 
            role: "Estudiante", 
            actor: "Evanna Lynch",
            image: "https://contentful.harrypotter.com/usf1vwtuqyxm/Wxu9GUqdYkq2aSswUaaAu/5ed0685b70b6f6d3ea286812c4190858/LunaLovegood_WB_F6_LunaLovegoodPromoShot_Promo_080615_Port.jpg",
            description: "Estudiante excéntrica de Ravenclaw conocida por su creencia en criaturas mágicas raras.",
            spells: 11,
            rating: 4.6
        },
        { 
            name: "Cedric Diggory", 
            house: "Hufflepuff", 
            role: "Estudiante", 
            actor: "Robert Pattinson",
            image: "https://lovelace-media.imgix.net/uploads/615/bdaea370-38c9-0134-b066-0a814d95abff.jpg",
            description: "Capitán del equipo de Quidditch de Hufflepuff y campeón del Torneo de los Tres Magos.",
            spells: 9,
            rating: 4.5
        }
    ];

    const houseConfig = {
        Gryffindor: {
            gradient: "from-red-800 via-accent-dark/80 to-red-900",
            color: "text-accent-dark",
            bg: "bg-gradient-to-r from-accent-dark/20 to-primary/20",
            icon: "🦁",
            border: "border-accent-dark/40",
            primaryColor: "#590202"
        },
        Slytherin: {
            gradient: "from-emerald-800 via-primary to-emerald-900",
            color: "text-accent",
            bg: "bg-gradient-to-r from-primary/20 to-accent/20",
            icon: "🐍",
            border: "border-accent/40",
            primaryColor: "#3868a6"
        },
        Ravenclaw: {
            gradient: "from-blue-800 via-accent to-blue-900",
            color: "text-secondary",
            bg: "bg-gradient-to-r from-accent/20 to-secondary/20",
            icon: "🦅",
            border: "border-secondary/40",
            primaryColor: "#66add9"
        },
        Hufflepuff: {
            gradient: "from-amber-700 via-secondary to-amber-800",
            color: "text-secondary",
            bg: "bg-gradient-to-r from-secondary/20 to-amber-900/20",
            icon: "🦡",
            border: "border-secondary/40",
            primaryColor: "#d9ab9a"
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { 
            opacity: 0, 
            y: 50,
            scale: 0.9
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    };

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-10"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-4 mb-6">
                        <GiMagicGate className="text-5xl text-accent animate-float" />
                        <h1 className="text-5xl font-bold text-gradient-magic font-magic tracking-wider">
                            ARCHIVO DE PERSONAJES
                        </h1>
                        <GiSpellBook className="text-5xl text-secondary animate-float" />
                    </div>
                    
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Descubre las biografías completas de magos, brujas y criaturas mágicas. 
                        Filtra por casa de Hogwarts, rol o estatus de sangre para encontrar a tus favoritos.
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
                        { label: "Personajes Totales", value: "450+", icon: FaUserTie, color: "text-accent" },
                        { label: "Casas Representadas", value: "4", icon: FaHatWizard, color: "text-secondary" },
                        { label: "Hechizos Únicos", value: "127", icon: GiSpellBook, color: "text-accent" },
                        { label: "Biografías", value: "100%", icon: FaBookDead, color: "text-secondary" }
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

                {/* Characters Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                >
                    {characters.map((character, index) => {
                        const house = houseConfig[character.house];
                        
                        return (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                whileHover={{ 
                                    y: -10,
                                    scale: 1.02,
                                    transition: { type: "spring", stiffness: 300 }
                                }}
                                className={`relative group rounded-2xl overflow-hidden bg-primary-dark border ${house.border} hover:border-accent transition-all duration-500 magic-shadow-dark`}
                            >
                                {/* Imagen del personaje - OPTIMIZADA para mostrar completo */}
                                <div className="relative h-80 overflow-hidden">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.5 }}
                                        className="h-full w-full relative"
                                    >
                                        {/* Overlay para mejorar contraste */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent z-10"></div>
                                        
                                        <img 
                                            src={character.image} 
                                            alt={character.name}
                                            className="h-full w-full object-cover object-center" // Cambiado a object-center
                                            style={{ 
                                                objectPosition: "center 30%", // Ajusta verticalmente para mostrar más cuerpo
                                                maxHeight: "320px" // Limita la altura máxima
                                            }}
                                            onError={(e) => {
                                                e.target.src = "https://images.unsplash.com/photo-1598153346810-860daa814c4b?q=80&w=1932";
                                            }}
                                        />
                                    </motion.div>
                                    
                                    {/* Badge de casa */}
                                    <div className={`absolute top-4 right-4 ${house.bg} backdrop-blur-md px-4 py-2 rounded-full border ${house.border} z-20`}>
                                        <span className={`flex items-center gap-2 font-bold ${house.color}`}>
                                            <FaHatWizard className="text-sm" />
                                            {character.house}
                                        </span>
                                    </div>
                                    
                                    {/* Overlay de favoritos */}
                                    <motion.button
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="absolute top-4 left-4 bg-primary-dark/80 backdrop-blur-sm p-2 rounded-full z-20 hover:bg-accent-dark transition-colors"
                                    >
                                        <FaHeart className="text-accent" />
                                    </motion.button>
                                </div>

                                {/* Contenido de la tarjeta */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
                                            {character.name}
                                        </h3>
                                        <div className="flex items-center gap-1">
                                            <FaStar className="text-yellow-400 text-sm" />
                                            <span className="text-sm font-bold text-white">{character.rating}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-4">
                                        <p className="text-gray-400 flex items-center gap-2">
                                            <FaBookDead className="text-accent" />
                                            <span className="font-medium">Rol:</span> {character.role}
                                        </p>
                                        
                                        <p className="text-gray-400">
                                            <span className="font-medium">Intérprete:</span> {character.actor}
                                        </p>
                                    </div>

                                    <p className="text-gray-300 text-sm mb-6 line-clamp-3 leading-relaxed">
                                        {character.description}
                                    </p>

                                    {/* Stats y acciones */}
                                    <div className="flex items-center justify-between pt-4 border-t border-primary">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1">
                                                <GiSpellBook className="text-accent text-sm" />
                                                <span className="text-sm text-gray-300">{character.spells} hechizos</span>
                                            </div>
                                        </div>
                                        
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`px-4 py-2 rounded-lg bg-gradient-to-r ${house.gradient} text-white font-medium text-sm hover-scale transition-all`}
                                        >
                                            Ver Perfil Completo
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Filtros y CTA */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center"
                >
                    <div className="inline-flex flex-wrap justify-center gap-4 mb-10">
                        {Object.entries(houseConfig).map(([house, config]) => (
                            <motion.button
                                key={house}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`px-6 py-3 rounded-full font-medium transition-all ${config.bg} border ${config.border} ${config.color} hover-scale`}
                                style={{ borderColor: config.primaryColor }}
                            >
                                <span className="flex items-center gap-2">
                                    {config.icon} {house}
                                </span>
                            </motion.button>
                        ))}
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            ¿No encuentras a tu personaje favorito? Explora nuestro archivo completo con más de 450 personajes detallados.
                        </p>
                        
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-magic text-white font-bold rounded-xl text-lg magic-shadow hover-scale transition-all"
                        >
                            <span className="flex items-center gap-3">
                                <GiCastle className="text-xl" />
                                Explorar Todos los Personajes (450+)
                            </span>
                        </motion.button>
                        
                        <div className="text-sm text-gray-500">
                            Actualizado con personajes de todas las sagas y libros
                        </div>
                        
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Characters;