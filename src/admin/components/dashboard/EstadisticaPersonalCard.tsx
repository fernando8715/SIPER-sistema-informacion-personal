import { cn } from "@/lib/utils";
import { Icon } from "lucide-react";

export interface EstadisticaPersonalProps {
    titleCard: string,
    valueOficiales: string | number;
    valueSuboficiales: string | number;
    valueSoldados: string | number;
    valueTotal: string | number;
    // change?: string;
    // trend?: "up" | "down" | "neutral";
    icon: React.ElementType;
    iconColor: string;
    bgColor: string;
    fontColor: string;
}


export const EstadisticaPersonalCard = ({ titleCard, valueOficiales, valueSuboficiales, valueSoldados, valueTotal, bgColor, icon, iconColor, fontColor }: EstadisticaPersonalProps) => {
    return (
        <div className={`grid grid-cols-10 items-center ${fontColor}`}>
            <h2 className="uppercase text-md col-start-1 col-end-3 text-left font-bold font-montserrat">{titleCard}</h2>
            <p className="text-lg font-medium text-center col-start-3 col-end-5 ">{valueOficiales}</p>
            <p className="text-lg font-medium text-center col-start-5 col-end-7">{valueSuboficiales}</p>
            <p className="text-lg font-medium text-center col-start-7 col-end-9">{valueSoldados}</p>
            <p className="text-lg font-medium text-center col-start-9 col-end-11">{valueTotal}</p>
            {/* <div className={cn("p-3 rounded-xl m-auto", bgColor, icon)}>
                <Icon className={iconColor} size={24} />
            </div> */}

        </div>
    )
}
