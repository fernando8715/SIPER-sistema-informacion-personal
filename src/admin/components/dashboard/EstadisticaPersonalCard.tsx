
export interface EstadisticaPersonalProps {
    titleCard: string,
    valueOficiales: string | number;
    valueSuboficiales: string | number;
    valueSoldados: string | number;
    valueTotal: string | number;
    fontColor: string;
}


export const EstadisticaPersonalCard = ({ titleCard, valueOficiales, valueSuboficiales, valueSoldados, valueTotal, fontColor }: EstadisticaPersonalProps) => {
    return (
        <div className={`grid grid-cols-9 items-center pl-2 rounded-lg ${fontColor}`}>
            <h2 className="uppercase text-md col-start-1 col-end-3 text-left font-bold font-montserrat">{titleCard}</h2>
            <p className="text-md font-normal text-center col-start-3 col-end-5 ">{valueOficiales} </p>
            <p className="text-md font-normal text-center col-start-5 col-end-7">{valueSuboficiales}</p>
            <p className="text-md font-normal text-center col-start-7 col-end-9">{valueSoldados}</p>
            <p className="text-md font-normal text-center col-start-9 col-end-11">{valueTotal}</p>
        </div>
    )
}
