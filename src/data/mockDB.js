// Data: mockDB.js (Simula la DB en memoria y gestiona la mutabilidad)
import * as initial from './initialData.js';

// Base de datos en memoria (mutables)
export const db = {
    usuarios: [...initial.initialUsuarios],
    proyectos: [...initial.initialProyectos],
    inventario: [...initial.initialInventarioObra],
    empleados: [...initial.initialEmpleados],
    finanzas: [...initial.initialFinanzas],
    licitaciones: [...initial.initialLicitaciones],
    planos: [...initial.initialPlanos],
    reportes: [...initial.initialReportesDiarios],
    solicitudesMateriales: [...initial.initialSolicitudesMateriales],
    solicitudesDinero: [...initial.initialSolicitudesDinero],
    ordenesCompra: [...initial.initialOrdenesCompra],
    inspeccionesCalidad: [...initial.initialInspeccionesCalidad],
    incidentesSeguridad: [...initial.initialIncidentesSeguridad],
};

// Función de utilidad para generar el siguiente ID numérico
export const generateNextId = (collection) => {
    const maxId = db[collection].reduce((max, item) => Math.max(max, item.id || 0), 0);
    return maxId + 1;
};

// Función de utilidad para generar el siguiente ID alfanumérico (ej: r1, ic2)
export const generateNextAlphanumId = (collection, prefix) => {
    const maxNum = db[collection].reduce((max, item) => {
        const num = parseInt(item.id.substring(prefix.length)) || 0;
        return Math.max(max, num);
    }, 0);
    return prefix + (maxNum + 1);
};