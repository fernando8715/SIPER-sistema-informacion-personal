import { Users, UserCheck, UserX, Calendar, Building2, UserStar } from "lucide-react";
import { StatCard, type StatCardProps } from "./StatCard";




export function DashboardStats() {
    const stats: StatCardProps[] = [
        {
            titleCard: "TOE",
            title: "Oficiales",
            value: 156,
            titleDisponibles: "Suboficiales",
            valueDisponibles: 156,
            titleNovedades: "Soldados",
            valueNovedades: 10,
            titleTotal: "Total",
            valueTotal: 10,
            // change: "+12% este mes",
            // trend: "up",
            icon: Users,
            iconColor: "text-primary",
            bgColor: "bg-primary/10",
        },
        {
            titleCard: "EFECTIVOS",
            title: "Oficiales",
            value: 156,
            titleDisponibles: "Suboficiales",
            valueDisponibles: 156,
            titleNovedades: "Soldados",
            valueNovedades: 10,
            titleTotal: "Total",
            valueTotal: 10,
            // change: "+12% este mes",
            // trend: "up",
            icon: UserStar,
            iconColor: "text-primary",
            bgColor: "bg-primary/10",
        },

        {
            titleCard: "Disponibles",
            title: "Oficiales",
            value: 156,
            titleDisponibles: "Suboficiales",
            valueDisponibles: 156,
            titleNovedades: "Soldados",
            valueNovedades: 10,
            titleTotal: "Total",
            valueTotal: 10,
            icon: UserCheck,
            iconColor: "text-warning",
            bgColor: "bg-warning/10",
        },
        {
            titleCard: "Novedades",
            title: "Oficiales",
            value: 156,
            titleDisponibles: "Suboficiales",
            valueDisponibles: 156,
            titleNovedades: "Soldados",
            valueNovedades: 10,
            titleTotal: "Total",
            valueTotal: 10,
            icon: UserX,
            iconColor: "text-accent-foreground",
            bgColor: "bg-accent",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 w-2xl">
            {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
            ))}
        </div>
    );
}
