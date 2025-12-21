import { DatosFamiliar } from "./DatosFamiliar"


export const InfoFamiliar = () => {
    return (
        <div className="infoFamilia">
            <DatosFamiliar parentesco='Padre' />
            <DatosFamiliar parentesco='Madre' />
            <DatosFamiliar parentesco='Esposa' />
            <DatosFamiliar parentesco='Hijo' />
        </div>
    )
}
