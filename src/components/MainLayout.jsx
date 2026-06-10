import Footer from './Footer';
import Navbar from './Navbar';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Header dùng chung */}
            <Navbar />

            {/* Khung nội dung thay đổi theo từng Page */}
            <main className="flex-1 p-8 max-w-7xl w-full mx-auto space-y-8">
                {children}
            </main>

            {/* Footer dùng chung */}
            <Footer />
        </div>
    );
}