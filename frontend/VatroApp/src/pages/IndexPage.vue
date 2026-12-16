<template>
  <q-page class="flex flex-center">
    <div class="column items-center">

      <h3>ADMIN</h3>
      <q-btn
        class="q-mt-md"
        color="primary"
        to="/config"
        label="configuration"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="primary"
        to="/MembersManagement"
        label="Member Management"
        no-caps
      />
      <h4>DISPATCHER</h4>
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/ddashboard"
        label="Dispatcher dashboard"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/incidentHistory"
        label="Incident history"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/liveIncident"
        label="Live incident"
        no-caps
      />
      <h4>OPERATIVAC</h4>
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/operativacHomePage"
        label="Operativac Home page"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/activeIncidents"
        label="aktivni incidenti"
        no-caps
      />
      <h4>OSTALO</h4>
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/ALARM"
        label="Alarm/notifikacije"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/login"
        label="prijava"
        no-caps
      />
      <q-btn
        class="q-mt-md"
        color="secondary"
        to="/profile"
        label="profili"
        no-caps
      />

    </div>
  </q-page>
</template>

<script setup>
//
</script>
