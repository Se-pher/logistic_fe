import axios from 'axios';

const tripApi = {
    // Gọi GET để lấy danh sách chuyến xe
    getAllTrips: async () => {
        const token = localStorage.getItem('token');
        const response = await axios.get(`/api/trips`, {
            headers: {
                // Nhét token vào để Spring Boot nó đéo chặn lỗi 401 Unauthorized
                Authorization: `Bearer ${token}` 
            }
        });
        return response.data;
    }
};

export default tripApi;