import { ToeVsEfectivos } from "@/admin/components/dashboard/ToeVsEfectivos"
import { EstadisticaCard } from "@/admin/components/dashboard/EstadisticaCard"
import { DistribucionPersonal } from "@/admin/components/dashboard/DistribucionPersonal"
import { valuesEstadisticaPersonal } from "@/helpers/getEmployees"
import { employees } from "@/data/employees"
import { CustomTitle } from "@/components/CustomTitle"


export const DashboardPage = () => {
    const personal = employees
    const { disponibles, novedades } = valuesEstadisticaPersonal(personal);
    console.log({ disponibles: disponibles });
    console.log({ novedades: novedades });


    return (
        <div className="pl-4 space-y-8 animate-fade-in">
            {/* Header */}

            <CustomTitle title="BADRA13" subtitle="Bienvenido al sistema de información personal" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="col-start-1 col-end-4">
                    <EstadisticaCard />
                </div>

                <div className="col-start-4 col-end-6">
                    <ToeVsEfectivos />
                </div>
            </div>

            <div>
                <DistribucionPersonal />
            </div>


            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"> */}
            {/* <div>
                <Novedades />
            </div> */}
        </div>
    )
}
