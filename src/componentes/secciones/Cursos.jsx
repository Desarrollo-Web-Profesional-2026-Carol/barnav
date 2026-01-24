import { motion } from "framer-motion";
import { GiSpellBook, GiMagicGate, GiGraduateCap, GiScrollQuill } from "react-icons/gi";
import { FaHatWizard, FaMagic, FaBook, FaUserGraduate, FaStar } from "react-icons/fa";

const Cursos = () => {
    const courses = [
        {
            title: "Defensa Contra las Artes Oscuras",
            instructor: "Remus Lupin",
            duration: "12 semanas",
            difficulty: "Intermedio",
            icon: FaMagic,
            color: "text-accent",
            description: "Aprende a defenderte de criaturas oscuras y maldiciones peligrosas.",
            students: 2450,
            rating: 4.9
        },
        {
            title: "Pociones Avanzadas",
            instructor: "Severus Snape",
            duration: "16 semanas",
            difficulty: "Avanzado",
            icon: GiSpellBook,
            color: "text-secondary",
            description: "Domina la elaboración de pociones complejas y sus aplicaciones mágicas.",
            students: 1890,
            rating: 4.8
        },
        {
            title: "Transformaciones Básicas",
            instructor: "Minerva McGonagall",
            duration: "8 semanas",
            difficulty: "Principiante",
            icon: FaHatWizard,
            color: "text-accent",
            description: "Introducción a la transfiguración de objetos y animales.",
            students: 3120,
            rating: 4.7
        },
        {
            title: "Historia de la Magia",
            instructor: "Cuthbert Binns",
            duration: "10 semanas",
            difficulty: "Principiante",
            icon: GiScrollQuill,
            color: "text-secondary",
            description: "Explora los eventos mágicos más importantes a través de la historia.",
            students: 1560,
            rating: 4.5
        },
        {
            title: "Cuidado de Criaturas Mágicas",
            instructor: "Rubeus Hagrid",
            duration: "14 semanas",
            difficulty: "Intermedio",
            icon: GiMagicGate,
            color: "text-accent",
            description: "Aprende sobre el cuidado y manejo de diversas criaturas mágicas.",
            students: 2780,
            rating: 4.9
        },
        {
            title: "Adivinación y Profecías",
            instructor: "Sybill Trelawney",
            duration: "12 semanas",
            difficulty: "Intermedio",
            icon: FaBook,
            color: "text-secondary",
            description: "Descubre los métodos de adivinación y la interpretación de profecías.",
            students: 1340,
            rating: 4.6
        }
    ];

    const difficultyColors = {
        "Principiante": "bg-primary text-accent",
        "Intermedio": "bg-accent text-primary-dark",
        "Avanzado": "bg-accent-dark text-white"
    };

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-4 mb-6">
                        <GiGraduateCap className="text-6xl text-accent animate-float" />
                        <GiSpellBook className="text-6xl text-secondary animate-float" />
                    </div>
                    
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 font-magic">
                        <span className="text-gradient-magic">
                            CURSOS MÁGICOS
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Domina las artes mágicas con nuestros cursos certificados. Desde transformaciones 
                        básicas hasta defensa contra las artes oscuras, encuentra el curso perfecto para ti.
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
                        { label: "Cursos Totales", value: "24", icon: GiSpellBook, color: "text-accent" },
                        { label: "Instructores", value: "12", icon: FaUserGraduate, color: "text-secondary" },
                        { label: "Estudiantes", value: "15,240", icon: FaHatWizard, color: "text-accent" },
                        { label: "Certificados", value: "8,560", icon: GiGraduateCap, color: "text-secondary" }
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

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {courses.map((course, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                            whileHover={{ y: -10 }}
                            className="group relative rounded-2xl overflow-hidden bg-primary-dark border border-primary hover:border-accent transition-all duration-500 magic-shadow-dark"
                        >
                            {/* Course Header */}
                            <div className="p-6 border-b border-primary">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-3 rounded-lg bg-primary ${course.color} bg-opacity-20`}>
                                            <course.icon className="text-2xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                                                {course.title}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-sm text-gray-400">Por: {course.instructor}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${difficultyColors[course.difficulty]}`}>
                                        {course.difficulty}
                                    </span>
                                </div>
                                
                                <p className="text-gray-300 text-sm">
                                    {course.description}
                                </p>
                            </div>

                            {/* Course Details */}
                            <div className="p-6">
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-accent">{course.duration}</div>
                                        <div className="text-xs text-gray-400">Duración</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-secondary">{course.students.toLocaleString()}</div>
                                        <div className="text-xs text-gray-400">Estudiantes</div>
                                    </div>
                                </div>
                                
                                {/* Rating */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1">
                                            <FaStar className="text-yellow-400" />
                                            <span className="font-bold text-white">{course.rating}</span>
                                        </div>
                                        <span className="text-sm text-gray-400">(450 reseñas)</span>
                                    </div>
                                    <div className="text-accent font-bold">Certificado</div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between pt-4 border-t border-primary">
                                    <button className="text-sm px-4 py-2 rounded-lg bg-accent hover:bg-accent/90 text-primary-dark font-medium transition-all duration-300">
                                        Inscribirse Ahora
                                    </button>
                                    
                                    <button className="text-sm px-4 py-2 rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium transition-all duration-300">
                                        Ver Programa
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
                        <div className="text-gray-400 max-w-2xl mx-auto">
                            ¿Listo para comenzar tu viaje mágico? Explora todos nuestros cursos 
                            y encuentra el perfecto para desarrollar tus habilidades.
                        </div>
                        
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-magic text-white font-bold rounded-xl text-lg magic-shadow hover-scale transition-all"
                        >
                            <span className="flex items-center gap-3">
                                <GiGraduateCap className="text-xl" />
                                Ver Todos los Cursos (24)
                            </span>
                        </motion.button>
                        
                        <div className="text-sm text-gray-500">
                            Todos los cursos incluyen certificado oficial de Hogwarts
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Cursos;