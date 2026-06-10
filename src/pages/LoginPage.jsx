import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { FloatLabel } from 'primereact/floatlabel';
import authApi from '../api/authApi';
import { useNavigate } from 'react-router-dom';
export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await authApi.login({ email, password });
            localStorage.setItem('token', response.data.token);
            navigate('/home');
        } catch (error) {
            alert('Login failed: ' + error.response.data.message);
        }
    };

    return (
        /* Vùng bao ngoài cùng: Flexbox căn giữa màn hình */
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Logistic</h1>

            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Đăng Nhập</h2>

                {/* space-y-6 của Tailwind sẽ tự động tạo khoảng cách đều đặn giữa các ô input */}
                <form onSubmit={handleLogin} className="flex flex-col gap-7">

                    {/* Ô nhập Email xài FloatLabel cho sang chảnh */}
                    {/* Ô nhập Email */}
                    <FloatLabel className="w-full">
                        <InputText
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pt-5 pb-3 px-3"
                        />
                        <label htmlFor="email">Email của ông</label>
                    </FloatLabel>

                    {/* Ô nhập Password */}
                    <FloatLabel className="w-full">
                        <Password
                            inputId="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            feedback={false}
                            toggleMask
                            inputClassName="w-full pt-5 pb-3 px-3"
                        />
                        <label htmlFor="password">Mật khẩu</label>
                    </FloatLabel>

                    {/* Nút Submit của PrimeReact */}
                    <Button
                        label="Đăng nhập ngay"
                        type="submit"
                        className="w-full p-3 bg-blue-600 hover:bg-blue-700 border-none font-bold text-lg mt-2"
                    />
                </form>
            </div>
        </div>
    );
}