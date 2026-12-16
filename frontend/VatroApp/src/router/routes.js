const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      // Admin
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'config', component: () => import('@/pages/admin/Config.vue') },
      { path: 'MembersManagement', component: () => import('@/pages/admin/MembersManagementPage.vue') },
      // Dispatcher
      { path: 'ddashboard', component: () => import('@/pages/dispatcher/DispatcherDashboardPage.vue') },
      { path: 'incidentHistory', component: () => import('@/pages/dispatcher/IncidentHistoryPage.vue') },
      { path: 'liveIncident', component: () => import('@/pages/dispatcher/LiveIncidentPage.vue') },
      // Operativac
      { path: 'operativacHomePage', component: () => import('@/pages/operativac/OperativacHomePage.vue') },
      { path: 'activeIncidents', component: () => import('@/pages/operativac/ActiveIncidentDetailsPage.vue') },
      { path: 'ALARM', component: () => import('@/pages/operativac/ALARM.vue') },
      // ostalo
      { path: 'login', component: () => import('@/pages/LoginPage.vue') },
      { path: 'profile', component: () => import('@/pages/ProfilePage.vue') }
      
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
