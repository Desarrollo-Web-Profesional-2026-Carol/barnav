import { readFile, writeFile, access } from 'node:fs/promises';

async function addUserAsync(newUser) {
  try {
    let users = [];
    
    try {
      await access('usuarios.json');
      const data = await readFile('usuarios.json', 'utf8');
      users = JSON.parse(data);
    } catch {
      console.log('Archivo no existe, creando nuevo...');
    }
    
    users.push(newUser);
    await writeFile('usuarios.json', JSON.stringify(users, null, 2));
    console.log('Usuario agregado exitosamente');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Ejecutar
addUserAsync({ nombre: "Alex Honnold", email: "alex@free.solo" });