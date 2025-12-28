import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";


const data = [
    { name: "Armagedon", value: 10, color: "hsl(175, 60%, 35%)" },
    { name: "Bravo", value: 28, color: "hsl(175, 60%, 50%)" },
    { name: "Cobra", value: 22, color: "hsl(175, 40%, 65%)" },
    { name: "Derrotero", value: 18, color: "hsl(210, 20%, 70%)" },
    { name: "APC", value: 15, color: "hsl(210, 15%, 80%)" },
    { name: "Plana Mayor", value: 38, color: "hsl(175, 60%, 25%)" },
];

export const DistribucionCompanias = () => {
    return (
        <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-card-foreground mb-6">
                Personal por compañias
            </h2>
            <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={3}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "hsl(0 0% 100%)",
                                border: "1px solid hsl(210 20% 88%)",
                                borderRadius: "8px",
                                boxShadow: "0 4px 16px -4px rgba(0, 0, 0, 0.12)",
                            }}
                        // formatter={(value: number) => [`${value} empleados`, ""]}
                        />
                        <Legend
                            layout="vertical"
                            verticalAlign="middle"
                            align="right"
                            iconType="circle"
                            iconSize={8}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
