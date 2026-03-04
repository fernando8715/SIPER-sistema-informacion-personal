import type { Employee } from "@/data/employees";

export const valuesEstadisticaPersonal = (employees: Employee[]) => {

    let disponibles: Employee[] = [];
    let novedades: Employee[] = [];


    employees.map(emp => {
        if (emp.estado === 'Disponible') {
            return disponibles.push(emp);
        };
        if (emp.estado === 'Novedad') {
            novedades.push(emp)
        }
    })

    return { disponibles, novedades }
}