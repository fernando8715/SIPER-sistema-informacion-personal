import { EstadisticaPersonalCard, type EstadisticaPersonalProps } from "./EstadisticaPersonalCard";

const estadisticaPersonal: EstadisticaPersonalProps[] = [
    {
        titleCard: "toe",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 456,
        valueTotal: 512,
        fontColor: "text-green-400",
    },
    {
        titleCard: "efectivos",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        fontColor: "text-black-900",
    },

    {
        titleCard: "disponibles",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        fontColor: "text-green-900",
    },
    {
        titleCard: "Novedades",
        valueOficiales: 156,
        valueSuboficiales: 49,
        valueSoldados: 10,
        valueTotal: 10,
        fontColor: "text-red-900",
    },
];

const styleTitle: string = `text-sm text-black font-montserrat font-bold text-center border-l-4 `


export const EstadisticaCard = () => {

    return (
        <div className="bg-card rounded-xl border border-border px-3 shadow-soft hover:shadow-medium transition-all duration-300 h-72 grid place-items-center font-montserrat">
            <h2 className="font-bold uppercase">estadistica de personal</h2>
            <div className="grid gap-y-3">
                <div className="grid grid-cols-9 mb-4">
                    <p className={`${styleTitle} col-start-3 col-end-5`}>Oficiales</p>
                    <p className={`${styleTitle} col-start-5 col-end-7`} >Suboficiales</p>
                    <p className={`${styleTitle} col-start-7 col-end-9`} >Soldados</p>
                    <p className={`${styleTitle} col-start-9 col-end-0`} >Total</p>
                </div>

                {estadisticaPersonal.map(card => (
                    <EstadisticaPersonalCard key={card.titleCard} {...card} />
                ))}

            </div>
        </div>
    );
}
