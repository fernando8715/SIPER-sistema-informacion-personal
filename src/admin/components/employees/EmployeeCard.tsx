import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { Empleado } from "@/mockData/empleados.mock"
import { Badge, Building2, Edit, Eye, IdCard, MapPin, MoreVertical, Phone, Trash2, Users } from "lucide-react"

import { useNavigate } from "react-router"


interface Props {
    empleado: Empleado
}

const statusColors = {
    Activo: "bg-success/10 text-success border-success/20",
    Inactivo: "bg-muted text-muted-foreground border-muted",
    Permiso: "bg-warning/10 text-warning border-warning/20",
    Comisión: "bg-primary/10 text-primary border-primary/20"
};


export const EmployeeCard = ({ empleado }: Props) => {

    const navigate = useNavigate();

    return (
        <div key={empleado.id}
            className="bg-card rounded-xl border border-border overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group">

            {/* Card Header */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 px-5 py-4 border-b border-border">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">

                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-card-foreground truncate">
                                {empleado.grado}. {empleado.nombres}
                            </h3>
                            <p className="text-sm text-primary font-medium">
                                {empleado.cargo}
                            </p>
                        </div>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-background/50 transition-all">
                                <MoreVertical size={18} className="text-muted-foreground" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="gap-2" onClick={() => navigate(`/empleados/info/${empleado.id}`)}>
                                <Eye size={16} />
                                Ver detalles
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                                <Edit size={16} />
                                Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                                <Trash2 size={16} />
                                Eliminar
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Card Body */}
            <div className="p-5 space-y-3" >
                <div className="flex items-center gap-3 text-sm">
                    <IdCard size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">Cédula:</span>
                    <span className="text-card-foreground font-medium">{empleado.cedula}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <Building2 size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">Compañía:</span>
                    <span className="text-card-foreground font-medium">{empleado.compania}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <Users size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">Pelotón:</span>
                    <span className="text-card-foreground font-medium">{empleado.peloton}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">Celular:</span>
                    <span className="text-card-foreground font-medium">{empleado.celular}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">Ubicación:</span>
                    <span className="text-card-foreground font-medium">{empleado.ubicacion}</span>
                </div>
            </div>

            {/* Card Footer */}
            <div className="px-5 py-3 bg-muted/30 border-t border-border flex items-center justify-between">
                <Badge variant="outline" className={cn("font-medium", statusColors[empleado.estado])}>
                    {empleado.estado}
                </Badge>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary hover:bg-primary/10"
                    onClick={() => navigate(`/empleados/info/${empleado.id}`)}
                >
                    Ver más
                </Button>
            </div>
        </div>)
}
