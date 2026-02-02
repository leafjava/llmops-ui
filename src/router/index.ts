import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { isLogin } from '@/utils/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import("@/views/layouts/DefaultLayout.vue"),
			children:[
				{
					path:'',
					redirect:'home' //重定向
				},
				{
					path:'home',
					name:'pages-home',
					component:() => import('@/views/pages/HomeView.vue')
				},
				{
					path:'space/apps',
					name:'space-apps-list',
					component:() => import('@/views/space/apps/ListView.vue')
				}
			]
    },
		{
      path: '/',
      component: () => import("@/views/layouts/BlankLayout.vue"),
			children:[
				{
					path:'auth/login',
					name:'auth-login',
					component:() => import('@/views/auth/LoginView.vue')
				}
			]
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
		{
			path:'/space/apps/:app_id',
			name:'space-apps-detail',
			component:() => import('@/views/space/apps/DetailView.vue')
		}
  ],
})


router.beforeEach(async (to, from, next) => {
	if(!isLogin && to.path !== '/auth/login'){
		return {
			path:'/auth/login'
		}
	}
	console.log('to:', to)
	console.log('from:', from)
	console.log('next:', next)
	next()
})

export default router
