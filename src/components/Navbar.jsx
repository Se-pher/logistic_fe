import { Button } from 'primereact/button';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    const navItems = [
        { label: 'Tổng quan', icon: 'pi pi-home', path: '/home' },
        { label: 'Chuyến xe', icon: 'pi pi-truck', path: '/trips' },
        { label: 'Tài xế', icon: 'pi pi-user', path: '/drivers' },
        { label: 'Khu vực khai thác', icon: 'pi pi-map-marker', path: '/zones' },
        { label: 'Báo cáo', icon: 'pi pi-chart-bar', path: '/reports' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-slate-800 text-white px-8 py-3 flex justify-between items-center shadow-md">
            {/* Logo */}
            <div className="flex items-center gap-2 mr-10">
                <i className="pi pi-truck text-2xl text-cyan-400"></i>
                <span className="text-xl font-bold tracking-wider">LOGISTIC SYSTEM</span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-1 flex-1">
                {navItems.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                            ${isActive(item.path)
                                ? 'bg-cyan-500 text-white shadow-sm'
                                : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                            }`}
                    >
                        <i className={`${item.icon} text-sm`}></i>
                        {item.label}
                    </button>
                ))}
            </div>

            {/* User + Logout */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-sm font-bold">A</div>
                    <span className="text-sm text-gray-300">Chào, <strong className="text-white">Admin</strong></span>
                </div>
                <Button
                    icon="pi pi-power-off"
                    className="p-button-rounded p-button-danger p-button-text !text-red-400 hover:!bg-slate-700"
                    onClick={handleLogout}
                    tooltip="Đăng xuất"
                />
            </div>
        </nav>
    );
}