import { EmployeesList } from "@/admin/components/employees/EmployeesList"
import { CustomTitle } from "@/components/CustomTitle"
import { Button } from "@/components/ui/button"
import { mockEmpleados } from "@/mockData/empleados.mock"
import { Plus } from "lucide-react"
import { useNavigate } from "react-router"



export const ListPersonal = () => {

    const navigate = useNavigate()

    return (
        <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                <CustomTitle title="Empleados" subtitle="Información del personal" />

                <Button onClick={() => navigate("/empleados/nuevo")} className="gap-2">
                    <Plus size={20} />
                    Nuevo Empleado
                </Button>
            </div>

            <EmployeesList employees={mockEmpleados} />
        </>
    )
}
