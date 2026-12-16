<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="text-h5 text-bold"> VatroApp </q-toolbar-title>
        <q-toolbar-title> Završni rad </q-toolbar-title>

        <div>VatroApp v1.0</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label class="text-h6"> DEBUG NAVIGACIJA</q-item-label>
        <template v-for="item in menuItems" :key="item.label">
          <template v-if="item.header">
            <q-separator spaced />
            
            <q-item-label header>{{ item.header }}</q-item-label>
          </template>

          <q-item clickable :to="item.to" exact>
            <q-item-section avatar>
              <q-icon :name="item.icon" />
            </q-item-section>

            <q-item-section>
              <q-item-label>{{ item.label }}</q-item-label>
              <q-item-label caption>{{ item.caption }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>


<script setup>
import { ref } from 'vue'

const menuItems = [
  {
    header: 'Općenito',
    label: 'Početna',
    caption: 'Glavni pregled',
    icon: 'home',
    to: '/'
  },
  {
    label: 'Prijava',
    caption: 'Login korisnika',
    icon: 'login',
    to: '/login'
  },
  {
    label: 'Profil',
    caption: 'Postavke i specijalnosti',
    icon: 'person',
    to: '/profile'
  },


  {
    header: 'Dispačer',
    label: 'Dispačer Dashboard',
    caption: 'Pokretanje uzbune',
    icon: 'dashboard',
    to: '/ddashboard'
  },
  {
    label: 'Aktivna intervencija',
    caption: 'Live odaziv operativaca',
    icon: 'sensors',
    to: '/liveIncident'
  },
  {
    label: 'Povijest intervencija',
    caption: 'Arhiva događaja',
    icon: 'history',
    to: '/incidentHistory'
  },


  {
    header: 'Operativac',
    label: 'Operativac Početna',
    caption: 'Status dostupnosti',
    icon: 'local_fire_department',
    to: '/operativacHomePage'
  },
  {
    label: 'Aktivni detalji',
    caption: 'Detalji trenutne intervencije',
    icon: 'assignment',
    to: '/activeIncidents'
  },
  {
    label: 'ALARM',
    caption: 'Ekran dolaznog poziva',
    icon: 'notifications_active',
    to: '/ALARM'
  },


  {
    header: 'Administracija',
    label: 'Upravljanje članovima',
    caption: 'Uloge i specijalnosti',
    icon: 'group',
    to: '/MembersManagement'
  },
  {
    label: 'Konfiguracija',
    caption: 'Checkliste i postavke',
    icon: 'settings',
    to: '/config'
  }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
