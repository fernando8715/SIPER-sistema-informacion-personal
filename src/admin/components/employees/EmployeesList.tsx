
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge, Filter, Search, X } from "lucide-react";

import { EmployeeCard } from "./EmployeeCard";
import type { Empleado } from "@/mockData/empleados.mock";




interface Props {
    employees: Empleado[],
}


// Opciones únicas para los filtros
const companias = ["Armagedon", "Bravo", "Cobra", 'APC', 'Plana Mayor'];
const pelotones = ["1", "2", "3", "4"];
const estados: Empleado["estado"][] = ["Activo", "Inactivo", "Permiso", "Comisión"];


export const EmployeesList = ({ employees }: Props) => {

    const [searchTerm, setSearchTerm] = useState("");

    // Estados de filtros
    const [filterCompania, setFilterCompania] = useState<string>("");
    const [filterPeloton, setFilterPeloton] = useState<string>("");
    const [filterEstado, setFilterEstado] = useState<string>("")

    const activeFiltersCount = [filterCompania, filterPeloton, filterEstado].filter(Boolean).length;

    const clearFilters = () => {
        setFilterCompania("");
        setFilterPeloton("");
        setFilterEstado("");
    };


    const filteredEmployees = useMemo(() => {
        return employees.filter(emp => {
            const matchesSearch =
                emp.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.grado.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.cedula.includes(searchTerm) ||
                emp.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.compania.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.peloton.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())

            const matchesCompania = !filterCompania || emp.compania === filterCompania;
            const matchesPeloton = !filterPeloton || emp.peloton === filterPeloton;
            const matchesEstado = !filterEstado || emp.estado === filterEstado;

            return matchesSearch && matchesCompania && matchesPeloton && matchesEstado;

        })

    }, [employees, searchTerm, filterCompania, filterPeloton, filterEstado]);

    return (
        <div className="animate-fade-in">

            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input placeholder="Buscar por nombre, cédula, cargo, compañía o ubicación..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
                </div>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <Filter size={4} />
                            Filtros
                            {activeFiltersCount > 0 && (
                                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                    {activeFiltersCount}
                                </Badge>
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64" align="end">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                {/* <h4 className="font-medium text-sm">Filtros</h4> */}
                                {activeFiltersCount > 0 && (
                                    <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-xs">
                                        <X size={14} className="mr-1" />
                                        Limpiar
                                    </Button>
                                )}
                            </div>

                            <div className="space-y-3">
                                <div className="space-y-1.5 grid grid-cols-2 items-center">
                                    <label className="text-sm text-muted-foreground mb-0">Compañía</label>
                                    <Select value={filterCompania} onValueChange={setFilterCompania}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {companias.map((compania) => (
                                                <SelectItem key={compania} value={compania}>
                                                    {compania}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5 grid grid-cols-2 items-center">
                                    <label className="text-sm text-muted-foreground mb-0">Pelotón</label>
                                    <Select value={filterPeloton} onValueChange={setFilterPeloton}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {pelotones.map((peloton) => (
                                                <SelectItem key={peloton} value={peloton}>
                                                    {peloton}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5 grid grid-cols-2 items-center">
                                    <label className="text-sm text-muted-foreground mb-0">Estado</label>
                                    <Select value={filterEstado} onValueChange={setFilterEstado}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {estados.map((estado) => (
                                                <SelectItem key={estado} value={estado}>
                                                    {estado}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>


            {/* Employee Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredEmployees.map(employee => (
                    <EmployeeCard key={employee.cedula} empleado={employee} />
                ))
                }
            </div >
        </div >


    )
}
