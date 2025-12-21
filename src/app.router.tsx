import { createBrowserRouter, Navigate } from "react-router";

import { PlatformLayout } from "./plataform/layout/PlatformLayout";
import { PersonalPage } from "./plataform/pages/personal/PersonalPage";
import { PersonPage } from "./plataform/pages/personal/PersonPage";
import { CursosPage } from "./plataform/pages/cursos/CursosPage";
import { InformacionPersonalPage } from "./plataform/pages/information/InformacionPersonalPage";
import { CondecoracionesPage } from "./plataform/pages/condecoraciones/CondecoracionesPage";
import { AuthLayout } from "./auth/layout/AuthLayout";
import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { AdminLayout } from "./admin/layout/AdminLayout";
import { DashboardPage } from "./admin/pages/dashboard/DashboardPage";
import { AdminInformacionPage } from "./admin/pages/information/AdminInformacionPage";
import { AdminPersonalPage } from "./admin/pages/personal/AdminPersonalPage";
import { AdminPersonPage } from "./admin/pages/personal/AdminPersonPage";


export const appRouter = createBrowserRouter([
    //* Main routes
    {
        path: '/',
        element: <PlatformLayout />,
        children: [
            {
                index: true,
                element: <PersonalPage />
            },
            {
                path: 'personal/:id',
                element: <PersonPage />
            },
            {
                path: 'informacionPersonal/:id',
                element: <InformacionPersonalPage />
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
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            {
                path: 'dashboard',
                element: <DashboardPage />,
                children: [
                    {
                        index: true,
                        element: <DashboardPage />
                    },
                    {
                        path: 'informacion',
                        element: <AdminInformacionPage />
                    },
                    {
                        path: 'personal',
                        element: <AdminPersonalPage />
                    },
                    {
                        path: 'person/:id',
                        element: <AdminPersonPage />
                    },
                ]
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to="/" />
    }
])