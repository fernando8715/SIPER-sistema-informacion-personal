import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge, Filter, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Empleado } from "@/mockData/empleados.mock";
import { useState } from "react";

export interface PropsCustomFilter {
    props: {
        searchTerm: string,
        setSearchTerm: (value: string) => void,
    }
};

// Opciones para los filtros
const companias = ["Armagedon", "Bravo", "Cobra", "Derrotero"];
const pelotones = ["A1", "A2", "A3", "A4"];
const estados: Empleado["estado"][] = ["Activo", "Inactivo", "Permiso", "Comisión"];



export const CustomFilter = ({ props }: PropsCustomFilter) => {
    const { searchTerm, setSearchTerm } = props

    // filtros
    const [filtroCompania, setFiltroCompania] = useState<string>('');
    const [filtroPeloton, setFiltroPeloton] = useState<string>('');
    const [filtroEstado, setFiltroEstado] = useState<string>('');

    const activeFiltersCount = [filtroCompania, filtroPeloton, filtroEstado].filter(Boolean).length;


    const clearFilters = () => {
        setFiltroCompania('');
        setFiltroPeloton('');
        setFiltroEstado('');
    }
    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input placeholder="Buscar por nombre, cédula, cargo, compañía o ubicación..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="gap-2">
                        <Filter size={18} />
                        Filtros
                        {activeFiltersCount > 0 && (
                            <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                {activeFiltersCount}
                            </Badge>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80" align="end">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">Filtros</h4>
                            {activeFiltersCount > 0 && (
                                <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-xs">
                                    <X size={14} className="mr-1" />
                                    Limpiar
                                </Button>
                            )}
                        </div>

                        <div className="space-y-3">
                            <div className="space-y-1.5">
                                <label className="text-sm text-muted-foreground">Compañía</label>
                                <Select value={filtroCompania} onValueChange={setFiltroCompania}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todas las compañías" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todas las compañías</SelectItem>
                                        {companias?.map((compania) => (
                                            <SelectItem key={compania} value={compania}>
                                                {compania}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm text-muted-foreground">Pelotón</label>
                                <Select value={filtroPeloton} onValueChange={setFiltroPeloton}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos los pelotones" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todos los pelotones</SelectItem>
                                        {pelotones?.map((peloton) => (
                                            <SelectItem key={peloton} value={peloton}>
                                                {peloton}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm text-muted-foreground">Estado</label>
                                <Select value={filtroEstado} onValueChange={setFiltroEstado}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Todos los estados" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Todos los estados</SelectItem>
                                        {estados?.map((estado) => (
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
    )
}
