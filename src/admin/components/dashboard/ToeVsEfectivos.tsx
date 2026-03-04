import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, CartesianGrid } from "recharts";

const data = [
    { name: "Oficiales", toe: 20, efectivos: 7 },
    { name: "Suboficiales", toe: 18, efectivos: 20 },
    { name: "Soldados", toe: 28, efectivos: 32 },
];

export const ToeVsEfectivos = () => {
    return (
        <div className="bg-card rounded-xl border border-border p-2 shadow-soft">
            <h2 className="text-lg font-semibold text-card-foreground mb-4 text-center">
                TOE VS EFECTIVOS
            </h2>
            <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 0, bottom: 0, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
                        <XAxis
                            dataKey="name"
                            tick={{ fill: "hsl(var(--foreground))", fontSize: 11 }}
                            tickLine={false}
                            axisLine={{ stroke: "hsl(var(--border))" }}
                        />
                        <YAxis
                            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip

                            formatter={(value: number, name: string) => [
                                `${value}`,
                                name === "toe" ? "TOE" : "Efectivos"
                            ]}
                        />
                        <Legend
                            formatter={(value) => value === "toe" ? "TOE" : "Efectivos"}
                        />
                        <Bar dataKey="toe" fill="hsl(175, 60%, 35%)" radius={[4, 4, 0, 0]} barSize={18} />
                        <Bar dataKey="efectivos" fill="hsl(175, 40%, 65%)" radius={[4, 4, 0, 0]} barSize={18} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
