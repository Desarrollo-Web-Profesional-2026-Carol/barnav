import { useState } from 'react';
import { motion } from 'framer-motion';
import { GiMagicGate, GiSpellBook, GiCastle } from 'react-icons/gi';
import { FaHatWizard, FaKey, FaEnvelope, FaUser, FaShieldAlt } from 'react-icons/fa';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        wizardName: '',
        house: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡${isLogin ? 'Bienvenido de vuelta' : 'Bienvenido a'} The Potter Archives!`);
    };

    return (
        <section className="relative min-h-screen bg-gradient-dark text-white overflow-hidden">
            {/* Efectos de fondo */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-20"></div>
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>

            <div className="container relative z-10 mx-auto px-4 py-20">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-4 mb-6">
                        <GiMagicGate className="text-5xl text-accent animate-float" />
                        <GiSpellBook className="text-5xl text-secondary animate-float" />
                        <GiCastle className="text-5xl text-accent animate-float" />
                    </div>
                    
                    <h1 className="text-5xl font-bold mb-4 font-magic">
                        <span className="text-gradient-magic">
                            {isLogin ? 'ACCESO AL ARCHIVO' : 'REGISTRO MÁGICO'}
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-300">
                        {isLogin 
                            ? 'Ingresa tus credenciales mágicas para acceder al archivo completo' 
                            : 'Crea tu perfil mágico y únete a nuestra comunidad'}
                    </p>
                </motion.div>

                <div className="max-w-md mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="glass-effect rounded-2xl p-8 border border-accent magic-shadow"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <FaShieldAlt className="text-2xl text-accent" />
                            <span className="text-sm text-gray-400">
                                {isLogin ? 'Protegido por Fidelius Charm' : 'Registro Seguro'}
                            </span>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {!isLogin && (
                                <>
                                    <div>
                                        <label className="flex items-center gap-2 text-accent mb-2 font-medium">
                                            <FaUser />
                                            Nombre Mágico
                                        </label>
                                        <input
                                            type="text"
                                            name="wizardName"
                                            value={formData.wizardName}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-primary-dark/50 border border-primary rounded-lg focus:outline-none focus:border-accent text-white placeholder-gray-500"
                                            placeholder="Ej: Harry Potter"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="flex items-center gap-2 text-accent mb-2 font-medium">
                                            <FaHatWizard />
                                            Casa de Hogwarts
                                        </label>
                                        <select
                                            name="house"
                                            value={formData.house}
                                            onChange={handleChange}
                                            className="w-full p-3 bg-primary-dark/50 border border-primary rounded-lg focus:outline-none focus:border-accent text-white"
                                            required
                                        >
                                            <option value="" className="text-gray-500">Selecciona una casa</option>
                                            <option value="Gryffindor" className="text-red-300">🦁 Gryffindor</option>
                                            <option value="Slytherin" className="text-emerald-300">🐍 Slytherin</option>
                                            <option value="Ravenclaw" className="text-blue-300">🦅 Ravenclaw</option>
                                            <option value="Hufflepuff" className="text-yellow-300">🦡 Hufflepuff</option>
                                        </select>
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="flex items-center gap-2 text-accent mb-2 font-medium">
                                    <FaEnvelope />
                                    Correo del Búho
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 bg-primary-dark/50 border border-primary rounded-lg focus:outline-none focus:border-accent text-white placeholder-gray-500"
                                    placeholder="tu@correomagico.com"
                                    required
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-accent mb-2 font-medium">
                                    <FaKey />
                                    Contraseña Secreta
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full p-3 bg-primary-dark/50 border border-primary rounded-lg focus:outline-none focus:border-accent text-white placeholder-gray-500"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            {isLogin && (
                                <div className="text-right">
                                    <button type="button" className="text-sm text-accent hover:text-secondary">
                                        ¿Olvidaste tu contraseña mágica?
                                    </button>
                                </div>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-accent hover:bg-accent/90 text-primary-dark font-bold py-4 rounded-lg text-lg transition-all duration-300 magic-shadow"
                            >
                                {isLogin ? 'Agita Tú Varita Para Acceder' : 'Registrarse en el Archivo'}
                            </motion.button>

                            <div className="text-center pt-6 border-t border-primary">
                                <button
                                    type="button"
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="text-accent hover:text-secondary transition-colors font-medium"
                                >
                                    {isLogin 
                                        ? '¿Nuevo en el mundo mágico? Crea una cuenta' 
                                        : '¿Ya tienes una cuenta? Inicia sesión'}
                                </button>
                            </div>
                        </form>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-8 text-center text-gray-400 text-sm"
                    >
                        <p>Este sitio está protegido por el Fidelius Charm.</p>
                        <p className="mt-2">Al acceder, aceptas los términos del Estatuto Internacional de Secreto.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Login;