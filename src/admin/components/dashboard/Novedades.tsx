
import { UserPlus, Edit, Trash2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { novedades } from "@/data/novedadesPersonal";


const iconMap = {
    created: { icon: UserPlus, color: "text-success", bg: "bg-success/10" },
    updated: { icon: Edit, color: "text-primary", bg: "bg-primary/10" },
    deleted: { icon: Trash2, color: "text-destructive", bg: "bg-destructive/10" },
    vacation: { icon: Calendar, color: "text-warning", bg: "bg-warning/10" },
};

export const Novedades = () => {
    return (
        <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-card-foreground mb-6">
                Novedades
            </h2>
            <div className="space-y-4">
                {novedades.map((novedad) => {
                    const { icon: Icon, color, bg } = iconMap[novedad.type];
                    return (
                        <div
                            key={novedad.id}
                            className="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                        >
                            <div className={cn("p-2 rounded-lg", bg)}>
                                <Icon className={color} size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-card-foreground">
                                    {novedad.description}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {novedad.time}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

