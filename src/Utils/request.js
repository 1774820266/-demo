import axios from 'axios';
import router from '../router';


// 图片地址拼接
const BASEURL = 'https://7s96329i87.zicp.fun/';
// const BASEURL = 'http://192.168.2.110:7313/'
// 创建 axios 实例
const service = axios.create({
	baseURL: '/api',
	// baseURL: `https://7s96329i87.zicp.fun`,
	// baseURL: 'http://192.168.2.110:7310/',
	// timeout: 10000,
});

// 添加请求拦截器
service.interceptors.request.use(config => {
	// 获取 token
	const token = sessionStorage.getItem('token');
	if (token) {
		config.headers['Authorization'] = `Bearer ${token}`;
	}


	return config;
}, error => {
	return Promise.reject(error);
});

// 响应拦截器
service.interceptors.response.use(response => {

	response.config.loadingInstance.close();
	// 处理 token 过期

	const {
		msg
	} = response.data;
	if (msg === 'The token is expired.') {

		router.push('/login');
		sessionStorage.clear();
		localStorage.clear();
	}


	return response.data;

}, error => {

	return Promise.reject(error);
});
export {
	BASEURL
};
export default service;