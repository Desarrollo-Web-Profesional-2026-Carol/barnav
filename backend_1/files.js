import { writeFileSync, readFileSync, existsSync } from "node:fs";

const usuarios = [
  { nombre: "Adam Ondra", email: "adam.ondra@climb.ing" }
];

const usersJson = JSON.stringify(usuarios, null, 2);
writeFileSync('usuarios.json', usersJson);

const readUsersJson = readFileSync('usuarios.json');
const readUsers = JSON.parse(readUsersJson);
console.log(readUsers);