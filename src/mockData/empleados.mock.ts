export interface Empleado {
  id: string;
  categoria: string;
  grado: string;
  nombres: string;
  cedula: string;
  cargo: string;
  compania: string;
  peloton: string;
  celular: string;
  estado: "Activo" | "Inactivo" | "Permiso" | "Comisión";
  ubicacion: string;
}

export const mockEmpleados: Empleado[] = [
  {
    id: "1",
    categoria: 'Suboficial',
    grado: 'SV',
    nombres: "Juan Carlos Pérez Mendoza",
    cedula: "1234567890",
    cargo: "Oficial de Operaciones",
    compania: "Armagedon",
    peloton: "1",
    celular: "+593 98 765 4321",
    estado: "Activo",
    ubicacion: "Base Norte"
  },
  {
    id: "2",
    categoria: 'Suboficial',
    grado: 'CT',
    nombres: "María Fernanda López García",
    cedula: "0987654321",
    cargo: "Suboficial de Logística",
    compania: "Armagedon",
    peloton: "1",
    celular: "+593 99 123 4567",
    estado: "Activo",
    ubicacion: "Base Sur"
  },
  {
    id: "3",
    categoria: 'Suboficial',
    grado: 'SV',
    nombres: "Roberto Andrés Martínez Silva",
    cedula: "1122334455",
    cargo: "Soldado de Comunicaciones",
    compania: "Bravo",
    peloton: "1",
    celular: "+593 97 555 6789",
    estado: "Permiso",
    ubicacion: "Base Central"
  },
  {
    id: "4",
    categoria: 'Suboficial',
    grado: 'SV',
    nombres: "Ana Lucía Hernández Vega",
    cedula: "5566778899",
    cargo: "Oficial de Inteligencia",
    compania: "Bravo",
    peloton: "2",
    celular: "+593 96 444 3210",
    estado: "Comisión",
    ubicacion: "Base Este"
  },
  {
    id: "5",
    categoria: 'Suboficial',
    grado: 'SS',
    nombres: "Carlos Eduardo Ramírez Torres",
    cedula: "6677889900",
    cargo: "Suboficial Técnico",
    compania: "Cobra",
    peloton: "3",
    celular: "+593 95 222 1098",
    estado: "Activo",
    ubicacion: "Base Oeste"
  }
];
