import { readFileSync, writeFileSync, existsSync } from 'node:fs';

function addUser(newUser) {
  let users = [];
  
  // Verificar si el archivo existe
  if (existsSync('usuarios.json')) {
    const data = readFileSync('usuarios.json', 'utf8');
    users = JSON.parse(data);
  }
  
  // Agregar nuevo usuario
  users.push(newUser);
  
  // Guardar
  writeFileSync('usuarios.json', JSON.stringify(users, null, 2));
  console.log('Usuario agregado:', newUser);
}

// Ejemplo de uso
addUser({ nombre: "Janja Garmbret", email: "janja@climb.ing" });