import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Card } from "@/components/ui/card";

import { personalxPelotones } from "@/data/personalxPelotones";
import { getPersonalxCompanias, personalPelotones } from "@/helpers/getPersonalPelotones";

export const DistribucionPersonal = () => {
    return (
        <Card className="p-6">
            <h2 className="text-xl font-bold font-montserrat text-card-foreground">
                Distribución de Personal por Compañias
            </h2>
            <div className="rounded-md border border-amber-950 overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-primary/10 border-amber-950 font-bold">
                            <TableHead className="font-semibold text-center">Compañia</TableHead>
                            <TableHead className="font-semibold">Pelotón</TableHead>
                            <TableHead className="text-center font-semibold">Oficiales</TableHead>
                            <TableHead className="text-center font-semibold">Suboficiales</TableHead>
                            <TableHead className="text-center font-semibold">Soldados</TableHead>
                            <TableHead className="text-center font-semibold">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {personalxPelotones.map((comp) => {
                            const personalCompanias = getPersonalxCompanias(comp.pelotones);
                            return (
                                <>
                                    {comp.pelotones.map((office, idx) => (
                                        <TableRow key={`${comp.compania}-${office.peloton}`}>
                                            {idx === 0 && (
                                                <TableCell
                                                    rowSpan={comp.pelotones.length + 1}
                                                    className="font-medium bg-blue-400/20 align-middle text-center"
                                                >
                                                    {comp.compania}
                                                </TableCell>
                                            )}
                                            <TableCell>{office.peloton}</TableCell>
                                            <TableCell className="text-center">{office.oficiales}</TableCell>
                                            <TableCell className="text-center">{office.suboficiales}</TableCell>
                                            <TableCell className="text-center">{office.soldados}</TableCell>
                                            <TableCell className="text-center">
                                                {office.oficiales + office.suboficiales + office.soldados}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    <TableRow key={`${comp.compania}-subtotal`} className="bg-blue-300/30 border-amber-950">
                                        <TableCell className="font-semibold text-primary">Subtotal</TableCell>
                                        <TableCell className="text-center font-semibold">{personalCompanias.oficiales}</TableCell>
                                        <TableCell className="text-center font-semibold">{personalCompanias.suboficiales}</TableCell>
                                        <TableCell className="text-center font-semibold">{personalCompanias.soldados}</TableCell>
                                        <TableCell className="text-center font-semibold text-primary">{personalCompanias.total}</TableCell>
                                    </TableRow>
                                </>
                            );
                        })}
                        <TableRow className="bg-primary/10 font-bold">
                            <TableCell colSpan={2}>Total General</TableCell>
                            <TableCell className="text-center">{personalPelotones.oficiales}</TableCell>
                            <TableCell className="text-center">{personalPelotones.suboficiales}</TableCell>
                            <TableCell className="text-center">{personalPelotones.soldados}</TableCell>
                            <TableCell className="text-center text-primary">{personalPelotones.total}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </Card>
    );
}

