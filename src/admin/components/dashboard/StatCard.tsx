import { cn } from "@/lib/utils";

export interface StatCardProps {
    titleCard: string,
    title: string;
    value: string | number;
    titleDisponibles: string;
    valueDisponibles: string | number;
    titleNovedades: string;
    valueNovedades: string | number;
    titleTotal: string;
    valueTotal: string | number;
    // change?: string;
    // trend?: "up" | "down" | "neutral";
    icon: React.ElementType;
    iconColor: string;
    bgColor: string;
}

export const StatCard = ({
    titleCard,
    title,
    value,
    titleDisponibles,
    valueDisponibles,
    titleNovedades,
    valueNovedades,
    titleTotal,
    valueTotal,
    icon: Icon,
    iconColor,
    bgColor,
}: StatCardProps) => {
    return (
        <div className="bg-card rounded-xl border border-border px-5 py-2 shadow-soft hover:shadow-medium transition-all duration-300 ">
            <div className="grid grid-cols-6 items-center">
                <h2 className="text-center font-bold font-montserrat">{titleCard}</h2>
                <div className="grid grid-cols-5 col-span-5">
                    <div >
                        <p className="text-sm font-medium text-muted-foreground text-center">{title}</p>
                        <p className="text-xl font-bold text-card-foreground text-center">{value}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground text-center">{titleDisponibles}</p>
                        <p className="text-xl text-center font-bold text-card-foreground">{valueDisponibles}</p>
                    </div>
                    <div>
                        <p className="text-sm text-center font-medium text-muted-foreground">{titleNovedades}</p>
                        <p className="text-xl text-center font-bold text-card-foreground ">{valueNovedades}</p>
                    </div>
                    <div>
                        <p className="text-sm text-center font-medium text-muted-foreground">{titleTotal}</p>
                        <p className="text-xl text-center font-bold text-card-foreground ">{valueTotal}</p>
                    </div>
                    <div className={cn("p-3 rounded-xl m-auto", bgColor,)}>
                        <Icon className={iconColor} size={24} />
                    </div>
                </div>
            </div>
        </div>
    );
}
