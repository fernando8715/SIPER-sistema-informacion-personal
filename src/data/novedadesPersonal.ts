export interface NovedadesProps {
    id: string;
    type: "created" | "updated" | "deleted" | "vacation";
    description: string;
    time: string;
}

export const novedades: NovedadesProps[] = [
    {
        id: "1",
        type: "created",
        description: "María González agregó a Carlos Mendoza",
        time: "Hace 2 horas",
    },
    {
        id: "2",
        type: "updated",
        description: "Se actualizó el puesto de Ana López",
        time: "Hace 4 horas",
    },
    {
        id: "3",
        type: "vacation",
        description: "Roberto Sánchez solicitó vacaciones",
        time: "Hace 6 horas",
    },
    {
        id: "4",
        type: "created",
        description: "Nuevo empleado: Laura Torres",
        time: "Ayer",
    },
    {
        id: "5",
        type: "updated",
        description: "Actualización de nómina completada",
        time: "Hace 2 días",
    },
];
