import { Outlet } from "react-router"
import { CustomSideBar } from "../components/dashboard/CustomSideBar"


export const MainLayout = () => {
    return (
        <div className="min-h-screen bg-background">
            <CustomSideBar />
            <main className="lg:ml-64 min-h-screen">
                <div className="p-6 pl-14 lg:p-8 lg:pl-8">

                    <Outlet />
                </div>
            </main>
        </div>
    )
}
