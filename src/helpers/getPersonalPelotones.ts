import { personalxPelotones, type PersonalxPelotonesProps } from "@/data/personalxPelotones";


export const getPersonalxCompanias = (pelotones: PersonalxPelotonesProps[]) => {
    return pelotones.reduce(
        (acc, curr) => ({
            oficiales: acc.oficiales + curr.oficiales,
            suboficiales: acc.suboficiales + curr.suboficiales,
            soldados: acc.soldados + curr.soldados,
            total: acc.total + curr.oficiales + curr.suboficiales + curr.soldados,
        }),
        { oficiales: 0, suboficiales: 0, soldados: 0, total: 0 }
    );
};

export const personalPelotones = personalxPelotones.reduce(
    (acc, compania) => {
        const totalCompanias = getPersonalxCompanias(compania.pelotones);
        return {
            oficiales: acc.oficiales + totalCompanias.oficiales,
            suboficiales: acc.suboficiales + totalCompanias.suboficiales,
            soldados: acc.soldados + totalCompanias.soldados,
            total: acc.total + totalCompanias.total,
        };
    },
    { oficiales: 0, suboficiales: 0, soldados: 0, total: 0 }
);