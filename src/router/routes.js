const routes = [
    {
      path: '/',
      redirect: '/login'
    },
    {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      // Home page
      { path: '/home', name: 'home', component: () => import('pages/HomePage.vue') },
      // Menu Page
       { path: '/menu', component: () => import('pages/MenuPage.vue') },
      // About Page
      { path: '/about', component: () => import('pages/AboutPage.vue') },
      // Gallery Page
      { path: '/gallery', component: () => import('pages/GalleryPage.vue') },
      // Admin Page
      { path: '/admin', component: () => import('pages/AdminPage.vue') },
      // Login Page
      { path: '/login', component: () => import('pages/LoginPage.vue') },
      // Additional routes can be added here

    ]
  },
  {
    path: '/login',
    component: () => import('pages/LoginPage.vue')
  },


  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
