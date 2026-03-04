import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import {
    Users,
    UserPlus,
    UserCircle,
    Building2,
    LayoutDashboard,
    Settings,
    ChevronDown,
    FileText,
    Calendar,
    DollarSign,
    Menu,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
    label: string;
    icon: React.ElementType;
    href?: string;
    children?: { label: string; href: string; icon: React.ElementType }[];
}

const navItems: NavItem[] = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/",
    },
    {
        label: "Personal",
        icon: Users,
        children: [
            { label: "Listado de personal", href: "/empleados", icon: Users },
            { label: "Nuevo Empleado", href: "/empleados/nuevo", icon: UserPlus },
            { label: "Información del Empleado", href: "/empleados/info/1", icon: UserCircle },
        ],
    },
    {
        label: "Departamentos",
        icon: Building2,
        href: "/departamentos",
    },
    {
        label: "Nómina",
        icon: DollarSign,
        href: "/nomina",
    },
    {
        label: "Asistencia",
        icon: Calendar,
        href: "/asistencia",
    },
    {
        label: "Reportes",
        icon: FileText,
        href: "/reportes",
    },
    {
        label: "Configuración",
        icon: Settings,
        href: "/configuracion",
    },
];


export const CustomSideBar = () => {
    const [expandedItems, setExpandedItems] = useState<string[]>(["Empleados"]);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    const toggleExpand = (label: string) => {
        setExpandedItems((prev) =>
            prev.includes(label)
                ? prev.filter((item) => item !== label)
                : [...prev, label]
        );
    };

    const isActive = (href: string) => location.pathname === href;
    const hasActiveChild = (children?: { href: string }[]) =>
        children?.some((child) => location.pathname === child.href);

    return (
        <>
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-sidebar text-sidebar-foreground lg:hidden shadow-medium"
            >
                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 lg:translate-x-0",
                    isMobileOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
                    <div className="w-10 h-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
                        <Users className="w-5 h-5 text-sidebar-primary-foreground" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg text-sidebar-foreground">
                            SIPER
                        </h1>
                        <p className="text-xs text-sidebar-foreground/60">
                            Sistema de Informacion Personal
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-88px)]">
                    {navItems.map((item) => (
                        <div key={item.label}>
                            {item.children ? (
                                <>
                                    <button
                                        onClick={() => toggleExpand(item.label)}
                                        className={cn(
                                            "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                            hasActiveChild(item.children)
                                                ? "bg-sidebar-accent text-sidebar-primary"
                                                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                                        )}
                                    >
                                        <span className="flex items-center gap-3">
                                            <item.icon size={14} />
                                            {item.label}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            className={cn(
                                                "transition-transform duration-200",
                                                expandedItems.includes(item.label) && "rotate-180"
                                            )}
                                        />
                                    </button>
                                    {expandedItems.includes(item.label) && (
                                        <div className="mt-1 ml-4 pl-4 border-l border-sidebar-border space-y-1 animate-fade-in">
                                            {item.children.map((child) => (
                                                <NavLink
                                                    key={child.href}
                                                    to={child.href}
                                                    onClick={() => setIsMobileOpen(false)}
                                                    className={cn(
                                                        "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
                                                        isActive(child.href)
                                                            ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                                                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                                                    )}
                                                >
                                                    <child.icon size={14} />
                                                    {child.label}
                                                </NavLink>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <NavLink
                                    to={item.href!}
                                    onClick={() => setIsMobileOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                        isActive(item.href!)
                                            ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                                    )}
                                >
                                    <item.icon size={20} />
                                    {item.label}
                                </NavLink>
                            )}
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}
