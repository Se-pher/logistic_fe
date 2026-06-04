import axiosClient from './axiosClient';

const authApi = {
    login(data) {
        return axiosClient.post('/v1/auth/login', data);
    },
    register(data) {
        return axiosClient.post('/v1/auth/register', data);
    },

};

export default authApi;