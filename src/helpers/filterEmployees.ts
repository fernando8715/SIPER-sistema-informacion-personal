import type { Employee } from "@/data/employees";

export const filterEmployees = (searchTerm: string, employees: Employee[]) => {

    const filteredEmployees = employees.filter(emp =>
        emp.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.cedula.includes(searchTerm) ||
        emp.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.compania.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.peloton.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.grado.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.estado.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return filteredEmployees
}