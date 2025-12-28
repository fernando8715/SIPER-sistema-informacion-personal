import { DistribucionCompanias } from "@/admin/components/dashboard/DistribucionCompanias"
import { DashboardStats } from "../../components/dashboard/DashbordStats"
import { Novedades } from "@/admin/components/dashboard/Novedades"

export const DashboardPage = () => {
    return (
        <div className="pl-48 space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="font-montserrat text-3xl font-bold text-foreground">BADRA13</h1>
                <p className="text-muted-foreground mt-1">
                    Bienvenido al sistema de información personal
                </p>
            </div>

            {/* Stats */}
            <DashboardStats />

            {/* Charts & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DistribucionCompanias />
                <Novedades />
            </div>
        </div>
    )
}
