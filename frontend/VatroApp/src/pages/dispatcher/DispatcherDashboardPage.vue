<template>
  <h5>DISPATCHER DASHBOARD</h5>
  <q-page padding>
    <div>
      <div class="col-6 col-sm-4">
        <q-responsive :ratio="2">
          <q-btn color="primary" push icon="notifications_active" size="25px" label="ALARMIRAJ" stack class="fit">
            <q-popup-proxy>


              <q-card class="my-card">
                <q-banner>
                  <template #avatar>
                    <q-icon name="warning" color="primary" />
                  </template>
                  Potvrdite aktivaciju uzbune.

                </q-banner>

                <q-separator />

                <q-card-actions align="around">
                  <q-btn color="red" v-close-popup>OTKAŽI</q-btn>
                  <q-btn color="green" to="liveIncident">POTVRDI</q-btn>
                </q-card-actions>
              </q-card>
            </q-popup-proxy>
          </q-btn>
        </q-responsive>
      </div>
      <br>

    </div>
    <div class="row q-col-gutter-md">
      <div class="col-6 col-sm-4">
        <q-responsive :ratio="1">
          <q-btn color="accent" icon="notifications_active" size="25px" label="BUTUN" stack class="fit" />
        </q-responsive>
      </div>
      <div class="col-6 col-sm-4">
        <q-responsive :ratio="1">
          <q-btn color="accent" icon="notifications_active" size="25px" label="BUTUN" stack class="fit" />
        </q-responsive>
      </div>
      <div class="col-6 col-sm-4">
        <q-responsive :ratio="1">
          <q-btn color="accent" icon="notifications_active" size="25px" label="BUTUN" stack class="fit" />
        </q-responsive>
      </div>
      <div class="col-6 col-sm-4">
        <q-responsive :ratio="1">
          <q-btn color="accent" icon="notifications_active" size="25px" label="BUTUN" stack class="fit" />
        </q-responsive>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue';



</script>
