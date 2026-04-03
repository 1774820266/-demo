import Vue from 'vue'
import Router from 'vue-router'
import Layout from '@/layout'

Vue.use(Router);

const router = new Router({
	routes: [{
		path: '/',
		component: Layout,
		redirect: '/Home', // 👈 访问 / 时自动跳转到 /Home
		children: [{
			path: 'Home', // 👈 改为相对路径（不要加 /）
			name: 'Home',
			meta: {
				label: '首页'
			},
			component: () => import('@/views/Home/index')
		}, {
			path: 'PublicPages', // 👈 改为相对路径（不要加 /）
			name: 'PublicPages',
			meta: {
				label: ''
			},
			component: () => import('@/views/PublicPages/index')
		}]
	}]
})

router.beforeEach((to, from, next) => {
	// 没token
	const width = window.innerWidth;
	let minw = width <= 1030;
	sessionStorage.setItem('minw', minw)
	if (sessionStorage.getItem('token') == null) {
		// 没token但跳转首页
		// if (to.path != '/login') {
		// 	next({
		// 		path: '/login'
		// 	})
		// } else {
		//没token但跳转登录页
		next()
		// }
	} else {
		//有token且有路由列表
		if (localStorage.getItem('routes') != null) {
			next()
		} else {
			//有token但没路由列表
			console.log('没路由');
			next()
		}
	}
})

export default router