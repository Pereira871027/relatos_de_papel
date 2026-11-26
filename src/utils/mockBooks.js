// src/utils/mockBooks.js

const TITULOS_BASE = [
    "El eco de las páginas",
    "Crónicas del cuaderno azul",
    "Cartas desde el sur",
    "La tinta y la memoria",
    "Sombras en el umbral",
    "Bitácora de un viajero",
    "El último manuscrito",
    "Voces entre líneas",
    "Avenida de los sueños",
    "La biblioteca invisible",
];

const AUTORES = [
    "Camila Restrepo",
    "Mateo Villalobos",
    "Lucía Mendoza",
    "Andrés Valdivia",
    "Sofía Benítez",
    "Tomás Echeverri",
    "Valeria Córdoba",
    "Diego Santamaría",
];

const CATEGORIAS = [
    "Ficción contemporánea",
    "Realismo mágico",
    "Ensayo y relato",
    "Misterio urbano",
    "Ciencia ficción",
];

function generarLibros(cantidad = 500) {
    return Array.from({ length: cantidad }, (_, index) => {
        const num = index + 1;
        const baseTitle = TITULOS_BASE[index % TITULOS_BASE.length];
        const author = AUTORES[index % AUTORES.length];
        const category = CATEGORIAS[index % CATEGORIAS.length];
        const price = Number((18 + (index % 35) * 1.5).toFixed(2));

        return {
            id: num,
            code: `RDP-${String(num).padStart(4, "0")}`,
            title: `${baseTitle} Vol. ${num}`,
            author,
            category,
            price,
            cover: `https://picsum.photos/seed/relato-${num}/300/420`,
            synopsis: `Edición ${num} de "${baseTitle}" escrita por ${author}. Una obra de ${category.toLowerCase()} dentro del catálogo de Relatos de Papel.`,
        };
    });
}

export const mockBooks = generarLibros(500);

export const mockUser = {
    id: "usr-101",
    name: "Jhon Pereira",
    email: "lector@relatosdepapel.com",
    role: "Lector Verificado",
    city: "Bogotá, Colombia",
};

export const initialMockOrders = [
    {
        id: "PED-1005",
        date: "2026-11-18",
        total: 42.5,
        itemsCount: 2,
        items: ["El eco de las páginas Vol. 1", "Cartas desde el sur Vol. 3"],
    },
    {
        id: "PED-1004",
        date: "2026-11-10",
        total: 25.5,
        itemsCount: 1,
        items: ["La tinta y la memoria Vol. 4"],
    },
    {
        id: "PED-1003",
        date: "2026-10-29",
        total: 61.0,
        itemsCount: 3,
        items: [
            "Sombras en el umbral Vol. 5",
            "Bitácora de un viajero Vol. 6",
            "El último manuscrito Vol. 7",
        ],
    },
    {
        id: "PED-1002",
        date: "2026-10-14",
        total: 31.5,
        itemsCount: 1,
        items: ["Voces entre líneas Vol. 8"],
    },
    {
        id: "PED-1001",
        date: "2026-10-02",
        total: 48.0,
        itemsCount: 2,
        items: ["Avenida de los sueños Vol. 9", "La biblioteca invisible Vol. 10"],
    },
];