import { createBrowserRouter, Navigate } from "react-router";

import { MainLayout } from "./admin/layout/MainLayout";
import { CursosPage } from "./plataform/pages/cursos/CursosPage";
import { CondecoracionesPage } from "./plataform/pages/condecoraciones/CondecoracionesPage";
import { AuthLayout } from "./auth/layout/AuthLayout";
import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { DashboardPage } from "./admin/pages/dashboard/DashboardPage";
import { ListPersonal } from "./admin/pages/personal/ListPersonal";
import { RegistroNuevoEmpleado } from "./admin/pages/personal/RegistroNuevoEmpleado";


export const appRouter = createBrowserRouter([
    //* Main routes
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'empleados',
                element: <ListPersonal />
            },
            {
                path: 'empleados/nuevo',
                element: <RegistroNuevoEmpleado />
            },
            {
                path: 'cursos/:curso',
                element: <CursosPage />
            },
            {
                path: 'condecoraciones/:condecoracion',
                element: <CondecoracionesPage />
            },

        ]
    },

    //* Auth routes
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            {
                index: true,
                element: <Navigate to="/auth/login" />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            },
        ]
    },

    //* Admin routes
    // {
    //     path: '/admin',
    //     element: <AdminLayout />,
    //     children: [
    //         {
    //             path: 'dashboard',
    //             element: <DashboardPage />,
    //             children: [
    //                 {
    //                     index: true,
    //                     element: <DashboardPage />
    //                 },
    //                 {
    //                     path: 'informacion',
    //                     element: <AdminInformacionPage />
    //                 },
    //                 {
    //                     path: 'personal',
    //                     element: <AdminPersonalPage />
    //                 },
    //                 {
    //                     path: 'person/:id',
    //                     element: <AdminPersonPage />
    //                 },
    //             ]
    //         }
    //     ]
    // },
    // {
    //     path: '*',
    //     element: <Navigate to="/" />
    // }
])