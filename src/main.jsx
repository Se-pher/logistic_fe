import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primeicons/primeicons.css";
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import MainLayout from './components/MainLayout';

// Trang placeholder dùng chung cho các tab chưa làm
function ComingSoon({ title, icon }) {
    return (
        <MainLayout>
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-gray-400">
                <i className={`${icon} text-5xl text-gray-300`}></i>
                <h2 className="text-xl font-semibold text-gray-500">{title}</h2>
                <p className="text-sm">Tính năng đang được phát triển...</p>
            </div>
        </MainLayout>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                {/* Redirect / về /home */}
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/trips" element={<ComingSoon title="Quản lý Chuyến xe" icon="pi pi-truck" />} />
                <Route path="/drivers" element={<ComingSoon title="Quản lý Tài xế" icon="pi pi-user" />} />
                <Route path="/reports" element={<ComingSoon title="Báo cáo & Thống kê" icon="pi pi-chart-bar" />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
