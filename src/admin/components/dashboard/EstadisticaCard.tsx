import { cn } from "@/lib/utils";
import { Icon, User, UserCheck, Users, UserStar, UserX } from "lucide-react";
import { EstadisticaPersonalCard, type EstadisticaPersonalProps } from "./EstadisticaPersonalCard";

const estadisticaPersonal: EstadisticaPersonalProps[] = [
    {
        titleCard: "toe",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 456,
        valueTotal: 512,
        // trend: "up",
        icon: Users,
        iconColor: "text-primary",
        bgColor: "bg-primary/10",
        fontColor: "text-black-900",
    },
    {
        titleCard: "efectivos",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        // change: "+12% este mes",
        // trend: "up",
        icon: UserStar,
        iconColor: "text-primary",
        bgColor: "bg-primary/10",
        fontColor: "text-black-900",
    },

    {
        titleCard: "disponibles",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        icon: UserCheck,
        iconColor: "text-warning",
        bgColor: "bg-warning/10",
        fontColor: "text-green-900",
    },
    {
        titleCard: "Novedades",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        icon: UserX,
        iconColor: "text-accent-foreground",
        bgColor: "bg-accent",
        fontColor: "text-red-900",
    },
];


export const EstadisticaCard = () => {

    return (
        <div className="bg-card rounded-xl border border-border px-5 py-2 shadow-soft hover:shadow-medium transition-all duration-300">
            <div className="grid grid-rows-2 gap-y-3">
                <div className="grid grid-cols-10">
                    <p className="text-lg text-black font-medium text-center col-start-3 col-end-5 border-l-4">Oficiales</p>
                    <p className="text-lg text-black font-medium text-center col-start-5 col-end-7 border-l-4">Suboficiales</p>
                    <p className="text-lg text-black font-medium text-center col-start-7 col-end-9 border-l-4">Soldados</p>
                    <p className="text-lg text-black font-medium text-center col-start-9 col-end-11 border-l-4">Total</p>
                </div>

                {estadisticaPersonal.map(card => (
                    <EstadisticaPersonalCard key={card.titleCard} {...card} />
                ))}

                {/* <div className={cn("p-3 rounded-xl m-auto", bgColor, icon)}>
                        <Icon className={iconColor} size={24} />
                    </div> */}
                {/* </div> */}
            </div>
        </div>
    );
}
