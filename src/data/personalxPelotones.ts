export interface PersonalxPelotonesProps {
    peloton: string,
    oficiales: number,
    suboficiales: number,
    soldados: number,
};


export interface CompaniaProps {
    compania: string,
    pelotones: PersonalxPelotonesProps[]
}


export const personalxPelotones: CompaniaProps[] = [
    {
        compania: "Armagedon",
        pelotones: [
            { peloton: "A 1", oficiales: 2, suboficiales: 4, soldados: 8 },
            { peloton: "A 2", oficiales: 2, suboficiales: 4, soldados: 8 },
            { peloton: "A 3", oficiales: 2, suboficiales: 3, soldados: 8 },
            { peloton: "A 4", oficiales: 2, suboficiales: 4, soldados: 8 },
        ],
    },
    {
        compania: "Bravo",
        pelotones: [
            { peloton: "B 1", oficiales: 1, suboficiales: 3, soldados: 7 },
            { peloton: "B 2", oficiales: 1, suboficiales: 3, soldados: 7 },
            { peloton: "B 3", oficiales: 2, suboficiales: 3, soldados: 7 },
            { peloton: "B 4", oficiales: 1, suboficiales: 3, soldados: 7 },
        ],
    },
    {
        compania: "Cobra",
        pelotones: [
            { peloton: "C 1", oficiales: 1, suboficiales: 2, soldados: 5 },
            { peloton: "C 2", oficiales: 1, suboficiales: 2, soldados: 4 },
            { peloton: "C 3", oficiales: 1, suboficiales: 2, soldados: 5 },
            { peloton: "C 4", oficiales: 1, suboficiales: 2, soldados: 4 },
        ],
    },
    {
        compania: "Derrotero",
        pelotones: [
            { peloton: "D 1", oficiales: 2, suboficiales: 3, soldados: 4 },
            { peloton: "D 2", oficiales: 1, suboficiales: 2, soldados: 3 },
            { peloton: "D 3", oficiales: 2, suboficiales: 3, soldados: 4 },
            { peloton: "D 4", oficiales: 1, suboficiales: 2, soldados: 3 },
        ],
    },
];
