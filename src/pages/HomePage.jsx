// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { InputText } from 'primereact/inputtext';
import { ProgressSpinner } from 'primereact/progressspinner';
import MainLayout from '../components/MainLayout';
import tripApi from '../api/tripApi';

export default function HomePage() {
    // Khởi tạo state rỗng với array [] để tránh crash khi gọi .filter()
    const [trips, setTrips] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); // Thêm state lỗi

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const data = await tripApi.getAllTrips();
                // Đảm bảo data luôn là array, kể cả khi API trả về null/undefined
                setTrips(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Lỗi khi lấy dữ liệu chuyến xe:", err);
                // Lưu lỗi nhưng KHÔNG crash app, KHÔNG dùng alert()
                setError("Không kết nối được tới máy chủ. Dữ liệu sẽ hiển thị khi Backend online.");
                setTrips([]); // Giữ array rỗng để không crash
            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
    }, []);

    const getStatusTag = (status) => {
        switch (status) {
            case 'RUNNING': return <Tag severity="success" value="Đang chạy" className="px-3 py-1 text-sm font-semibold" />;
            case 'DELAYED': return <Tag severity="warning" value="Trễ giờ" className="px-3 py-1 text-sm font-semibold" />;
            case 'ISSUE': return <Tag severity="danger" value="Sự cố" className="px-3 py-1 text-sm font-semibold" />;
            default: return <Tag severity="info" value="Không rõ" />;
        }
    };

    // Dùng optional chaining + fallback để tránh crash khi trips là []
    const totalActive = trips.filter(t => t?.status === 'RUNNING').length;
    const totalDelayed = trips.filter(t => t?.status === 'DELAYED').length;
    const totalIssue = trips.filter(t => t?.status === 'ISSUE').length;

    const filteredTrips = trips.filter(trip =>
        (trip?.route && trip.route.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (trip?.id && trip.id.toString().toLowerCase().includes(searchTerm.toLowerCase())) ||
        (trip?.driver && trip.driver.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Helper hiển thị N/A nếu giá trị null/undefined/rỗng
    const display = (val) => (val !== null && val !== undefined && val !== '') ? val : 'N/A';

    return (
        <MainLayout>
            {/* Banner lỗi kết nối - Navbar vẫn hiện, chỉ cảnh báo nhẹ nhàng */}
            {error && (
                <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 px-5 py-3 rounded-xl shadow-sm">
                    <i className="pi pi-exclamation-circle text-amber-500 text-xl"></i>
                    <div>
                        <p className="font-semibold text-sm">Mất kết nối Backend</p>
                        <p className="text-xs text-amber-600">{error}</p>
                    </div>
                </div>
            )}

            {/* Loading spinner */}
            {loading ? (
                <div className="flex flex-col justify-center items-center h-64 gap-4">
                    <ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="4" />
                    <p className="text-sm text-gray-400">Đang tải dữ liệu...</p>
                </div>
            ) : (
                <>
                    {/* STATS OVERVIEW */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500 flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500 uppercase">Đang vận hành</p>
                                <p className="text-3xl font-bold text-gray-800 mt-1">{totalActive}</p>
                            </div>
                            <div className="p-3 bg-green-50 text-green-500 rounded-full text-xl pi pi-play"></div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500 flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500 uppercase">Cảnh báo trễ giờ</p>
                                <p className="text-3xl font-bold text-gray-800 mt-1">{totalDelayed}</p>
                            </div>
                            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-full text-xl pi pi-clock"></div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500 flex justify-between items-center">
                            <div>
                                <p className="text-sm font-medium text-gray-500 uppercase">Gặp sự cố</p>
                                <p className="text-3xl font-bold text-gray-800 mt-1">{totalIssue}</p>
                            </div>
                            <div className="p-3 bg-red-50 text-red-500 rounded-full text-xl pi pi-exclamation-triangle"></div>
                        </div>
                    </div>

                    {/* FILTER & TOOLBAR */}
                    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                        <span className="p-input-icon-left w-full max-w-md">
                            <i className="pi pi-search text-gray-400 pl-3" />
                            <InputText
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Tìm mã chuyến, tuyến đường, tài xế..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </span>
                        <Button label="Thêm chuyến xe mới" icon="pi pi-plus" className="bg-blue-600 hover:bg-blue-700 border-none px-4 py-2 text-sm font-medium" />
                    </div>

                    {/* ACTIVE TRIPS BOARD */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                            Giám sát chuyến xe thời gian thực ({filteredTrips.length})
                        </h2>

                        {filteredTrips.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200 text-gray-500">
                                <i className="pi pi-inbox text-4xl text-gray-300 mb-3 block"></i>
                                {error
                                    ? 'Không có dữ liệu — Backend chưa kết nối.'
                                    : 'Không có chuyến xe nào đang hoạt động.'
                                }
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {filteredTrips.map((trip) => (
                                    <div key={trip?.id ?? Math.random()} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 p-6 flex flex-col justify-between space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{display(trip?.id)}</span>
                                                <h3 className="text-lg font-bold text-gray-800 mt-2">{display(trip?.route)}</h3>
                                            </div>
                                            {getStatusTag(trip?.status)}
                                        </div>

                                        <div className="grid grid-cols-2 gap-y-3 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <div className="text-gray-500"><i className="pi pi-user mr-2"></i>Tài xế:</div>
                                            <div className="font-semibold text-gray-800 text-right">{display(trip?.driver)}</div>
                                            <div className="text-gray-500"><i className="pi pi-credit-card mr-2"></i>Biển số:</div>
                                            <div className="font-semibold text-gray-800 text-right tracking-wider">{display(trip?.plate)}</div>
                                        </div>

                                        <div className="flex justify-end gap-2 pt-2">
                                            <Button label="Định vị GPS" icon="pi pi-map-marker" className="p-button-outlined p-button-sm text-blue-600 border-blue-600 hover:bg-blue-50 py-1 px-3 text-xs" />
                                            <Button label="Chi tiết" icon="pi pi-chevron-right" className="p-button-sm bg-gray-800 hover:bg-gray-900 border-none py-1 px-3 text-xs" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </MainLayout>
    );
}