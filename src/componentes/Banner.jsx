import { motion } from "motion/react"

const Banner = () => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-primary to-secondary text-white p-8 text-center"
        >
            <h2 className="text-3xl font-bold mb-2">¡Bienvenido a CAROL Cursos!</h2>
            <p className="text-lg">Aprende con los mejores cursos online</p>
        </motion.div>
    )
}

export default Banner