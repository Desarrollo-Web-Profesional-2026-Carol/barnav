import os from 'os';
import fs from 'fs';

console.log('=== Información del Sistema ===');
console.log('Sistema Operativo:', os.platform(), os.release());
console.log('Arquitectura:', os.arch());
console.log('Memoria Total (RAM):', Math.round(os.totalmem() / 1024 / 1024 / 1024) + ' GB');
console.log('Memoria Libre:', Math.round(os.freemem() / 1024 / 1024 / 1024) + ' GB');
console.log('CPUs:', os.cpus().length);
console.log('Tiempo de actividad:', Math.round(os.uptime() / 3600) + ' horas');
console.log('Directorio de inicio:', os.homedir());
console.log('Usuario:', os.userInfo().username);