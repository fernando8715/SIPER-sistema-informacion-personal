// export enum Categoria {
//     oficial = 'oficial',
//     suboficial = 'suboficial',
//     slp = 'slp',
//     sl18 = 'sl18'
// }

// export enum Grado {
//     tenienteCoronel = 'tc',
//     mayor = 'my',
//     capitan = 'ct',
//     teniente = 'te',
//     subteniente = 'st',
//     sargentoPrimero = 'sp',
//     sargentoViceprimero = 'sv',
//     sargentoSegundo = 'ss',
//     caboPrimero = 'cp',
//     caboSegundo = 'cs',
//     caboTercero = 'c3',
//     slp = 'slp',
//     sl18 = 'sl18',
// };

// export enum Companias {
//     armagedon = 'a',
//     bravo = 'b',
//     cobra = 'c',
//     derrotero = 'd',
//     apc = 'apc',
//     planaMayor = 'plana mayor',
// }


export interface Employee {
    id: string;
    nombres: string;
    apellidos: string;
    categoria: string;
    grado: string;
    cedula: string;
    cargo: string;
    compania: string;
    peloton: string;
    celular: string;
    estado: "Disponible" | "Novedad"
};


export const employees: Employee[] = [
    {
        id: "1",
        nombres: "Andres",
        apellidos: "Mendoza",
        categoria: 'oficial',
        grado: 'MY',
        cedula: '1234567890',
        cargo: "Oficial de Operaciones",
        estado: "Disponible",
        celular: "+593 98 765 4321",
        compania: 'A',
        peloton: "A3",
    },
    {
        id: "2",
        nombres: "Andres",
        apellidos: "Mendoza",
        categoria: 'Oficial',
        grado: 'MY',
        cedula: '1234567890',
        cargo: "Comandante peloton",
        estado: "Disponible",
        celular: "+593 98 765 4321",
        compania: "A",
        peloton: "A2",
    },
    {
        id: "3",
        nombres: "Andres",
        apellidos: "Mendoza",
        categoria: 'Oficial',
        grado: 'MY',
        cedula: '1234567890',
        cargo: "Comandante peloton",
        estado: "Disponible",
        celular: "+593 98 765 4321",
        compania: "A",
        peloton: "A1",
    },
    {
        id: "4",
        nombres: "Andres",
        apellidos: "Mendoza",
        categoria: 'Oficial',
        grado: 'MY',
        cedula: '1234567890',
        cargo: "Oficial de Operaciones",
        estado: "Novedad",
        celular: "+593 98 765 4321",
        compania: "A",
        peloton: "A4",
    },
    {
        id: "5",
        nombres: "Juan Carlos",
        apellidos: "Pérez Mendoza",
        categoria: 'Suboficial',
        grado: 'SV',
        cedula: '134567890',
        cargo: "Suboficial de personal",
        estado: "Disponible",
        celular: "+593 98 765 4321",
        compania: "B",
        peloton: "B1",
    },
    {
        id: "6",
        nombres: "Martin",
        apellidos: "Gonzalez",
        categoria: 'Suboficial',
        grado: 'C3',
        cedula: '12367890',
        cargo: "Comandante escuadra",
        estado: "Novedad",
        celular: "+593 98 765 4321",
        compania: "B",
        peloton: "B2",
    },
    {
        id: "7",
        nombres: "Juan Carlos",
        apellidos: "Pérez Mendoza",
        categoria: 'Soldado',
        grado: 'SLP',
        cedula: '12345690',
        cargo: "Fusilero",
        estado: "Novedad",
        celular: "+593 98 765 4321",
        compania: "B",
        peloton: "B3",
    },
    {
        id: "8",
        nombres: "Juan Carlos",
        apellidos: "Pérez Mendoza",
        categoria: 'Soldado',
        grado: 'SLP',
        cedula: '64567890',
        cargo: "EXDE",
        estado: "Novedad",
        celular: "+593 98 765 4321",
        compania: "C",
        peloton: "C3",
    }
];


