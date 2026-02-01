const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017/";
const dbName = "proyectosDB";
const collectionName = "proyectos";

async function main() {
  const client = new MongoClient(url);
  
  try {
    // 1. CONECTAR
    console.log("🔌 Conectando a MongoDB...");
    await client.connect();
    console.log(" Conectado exitosamente");
    
    const db = client.db(dbName);
    const proyectos = db.collection(collectionName);
    
    // 2. AGREGAR (Create)
    console.log("\n AGREGANDO PROYECTOS...");
    
    const nuevoProyecto = {
      titulo: "Sistema de Gestión Académica",
      descripcion: "Plataforma para gestionar cursos, tareas y calificaciones",
      materia: "Desarrollo Web Avanzado",
      integrantes: ["Juan Pérez", "María García", "Carlos López"],
      fechaEntrega: new Date("2024-06-15"),
      estado: "en progreso",
      dificultad: "alta",
      calificacion: null,
      tecnologias: ["Node.js", "React", "MongoDB", "Express"],
      profesor: "Dr. Rodríguez",
      fechaCreacion: new Date()
    };
    
    const resultadoInsert = await proyectos.insertOne(nuevoProyecto);
    console.log(` Proyecto agregado con ID: ${resultadoInsert.insertedId}`);
    
    // Insertar más proyectos para pruebas
    await proyectos.insertMany([
      {
        titulo: "E-commerce para Librería",
        descripcion: "Tienda en línea para venta de libros",
        materia: "Comercio Electrónico",
        integrantes: ["Ana Martínez"],
        fechaEntrega: new Date("2024-05-30"),
        estado: "pendiente",
        dificultad: "media",
        calificacion: null,
        tecnologias: ["PHP", "MySQL", "JavaScript"],
        profesor: "Mtra. Sánchez",
        fechaCreacion: new Date()
      },
      {
        titulo: "App de Notas",
        descripcion: "Aplicación móvil para tomar notas con sincronización en la nube",
        materia: "Desarrollo Móvil",
        integrantes: ["Luis Ramírez", "Patricia Castro"],
        fechaEntrega: new Date("2024-04-20"),
        estado: "completado",
        dificultad: "baja",
        calificacion: 95,
        tecnologias: ["React Native", "Firebase"],
        profesor: "Ing. Torres",
        fechaCreacion: new Date()
      }
    ]);
    
    // 3. LISTAR TODOS (Read All)
    console.log("\n LISTANDO TODOS LOS PROYECTOS...");
    const todosProyectos = await proyectos.find().toArray();
    console.log(` Total proyectos: ${todosProyectos.length}`);
    todosProyectos.forEach((p, i) => {
      console.log(`${i+1}. ${p.titulo} - ${p.estado} (${p.materia})`);
    });
    
    // 4. LISTAR UNO ESPECÍFICO (Read One)
    console.log("\n BUSCANDO PROYECTO ESPECÍFICO...");
    const proyectoEspecifico = await proyectos.findOne({
      titulo: "Sistema de Gestión Académica"
    });
    console.log("Proyecto encontrado:");
    console.log(`  Título: ${proyectoEspecifico.titulo}`);
    console.log(`  Estado: ${proyectoEspecifico.estado}`);
    console.log(`  Integrantes: ${proyectoEspecifico.integrantes.join(", ")}`);
    
    // 5. BUSCAR POR CONDICIÓN (Read with Condition)
    console.log("\n BUSCANDO PROYECTOS COMPLETADOS...");
    const proyectosCompletados = await proyectos.find({
      estado: "completado"
    }).toArray();
    console.log(`Proyectos completados: ${proyectosCompletados.length}`);
    proyectosCompletados.forEach(p => {
      console.log(`  - ${p.titulo} (Calificación: ${p.calificacion || "Sin calificar"})`);
    });
    
    // 6. ORDENAR ASCENDENTE (Sort Ascending)
    console.log("\n ORDENANDO POR FECHA DE ENTREGA (ASCENDENTE)...");
    const ordenadosAsc = await proyectos.find()
      .sort({ fechaEntrega: 1 })
      .limit(3)
      .toArray();
    ordenadosAsc.forEach(p => {
      console.log(`  ${p.fechaEntrega.toISOString().split('T')[0]} - ${p.titulo}`);
    });
    
    // 7. ORDENAR DESCENDENTE (Sort Descending)
    console.log("\n ORDENANDO POR DIFICULTAD (DESCENDENTE)...");
    // Primero creamos un índice de dificultad personalizado
    const dificultadOrden = { baja: 1, media: 2, alta: 3 };
    
    const todos = await proyectos.find().toArray();
    const ordenadosPorDificultad = todos.sort((a, b) => {
      return dificultadOrden[b.dificultad] - dificultadOrden[a.dificultad];
    });
    
    ordenadosPorDificultad.slice(0, 3).forEach(p => {
      console.log(`  ${p.dificultad.toUpperCase()} - ${p.titulo}`);
    });
    
    // 8. MODIFICAR (Update)
    console.log("\n MODIFICANDO PROYECTO...");
    const updateResult = await proyectos.updateOne(
      { titulo: "Sistema de Gestión Académica" },
      { 
        $set: { 
          estado: "completado",
          calificacion: 88,
          fechaFinalizacion: new Date()
        }
      }
    );
    console.log(` Proyectos modificados: ${updateResult.modifiedCount}`);
    
    // Verificar modificación
    const proyectoActualizado = await proyectos.findOne({
      titulo: "Sistema de Gestión Académica"
    });
    console.log(`Nuevo estado: ${proyectoActualizado.estado}, Calificación: ${proyectoActualizado.calificacion}`);
    
    // 9. ELIMINAR (Delete)
    console.log("\n ELIMINANDO PROYECTO...");
    const deleteResult = await proyectos.deleteOne({
      titulo: "App de Notas"
    });
    console.log(` Proyectos eliminados: ${deleteResult.deletedCount}`);
    
    // 10. ESTADO FINAL
    console.log("\n ESTADO FINAL DE LA BASE DE DATOS...");
    const conteoFinal = await proyectos.countDocuments();
    console.log(`Total proyectos restantes: ${conteoFinal}`);
    
    // Resumen por estado
    const pipeline = [
      {
        $group: {
          _id: "$estado",
          total: { $sum: 1 },
          promedioCalificacion: { $avg: "$calificacion" }
        }
      }
    ];
    
    const resumen = await proyectos.aggregate(pipeline).toArray();
    console.log("\n RESUMEN POR ESTADO:");
    resumen.forEach(item => {
      console.log(`  ${item._id}: ${item.total} proyectos, Calificación promedio: ${item.promedioCalificacion?.toFixed(2) || "N/A"}`);
    });
    
  } catch (error) {
    console.error(" Error:", error);
  } finally {
    // Cerrar conexión
    await client.close();
    console.log("\n🔌 Conexión a MongoDB cerrada");
  }
}

// Ejecutar el script
main();