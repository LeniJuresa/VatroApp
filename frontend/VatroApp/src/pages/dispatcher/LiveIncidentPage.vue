<template>
  <q-page padding>
    <p>LIVE INCIDENT</p>

    <div class="q-pa-md">
      <div class="q-gutter-md row">
        <q-select
          ref="selectRef"
          filled
          v-model="model"
          use-input
          hide-selected
          fill-input
          input-debounce="0"
          behavior="menu"
          :options="options"
          @filter="filterFn"
          @input-value="setModel"
          label="Tip intervencije"
          style="width: 100%; max-width: 350px"
        >
          <template #no-option>
            <q-item clickable v-close-popup @click="potvrdiUnos">
              <q-item-section>
                <q-item-label>
                  Dodaj: <strong>"{{ trenutniUnos }}"</strong>
                </q-item-label>
              </q-item-section>
            </q-item>
          </template>
        </q-select>
      </div>
    </div>

    <div>
      <q-btn color="primary" @click="spremi()">DEBUG PROBA</q-btn>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const model = ref(null)
const trenutniUnos = ref('')
const selectRef = ref(null)

const stringOptions = [
  'Požar otvorenog prostora',
  'Požar zatvorenog prostora',
  'Požar objekta',
  'Požar dimnjaka',
  'Požar vozila',
  'Požar raslinja',
  'Požar otpada / kontejnera',
  'Prometna nesreća',
  'Otvaranje vrata / lift',
  'Uklanjanje stabla / prepreke',
  'Ispumpavanje vode',
  'Sanacija krovišta / nevrijeme',
  'Opasne tvari / curenje plina',
  'Spašavanje ljudi / životinja',
  'Izviđanje',
  'Osiguranje / dežurstvo',
  'Prijevoz vode'
]

const options = ref(stringOptions)

function filterFn(val, update) {
  trenutniUnos.value = val
  update(() => {
    const needle = val.toLowerCase()
    options.value = stringOptions.filter((v) =>
      v.toLowerCase().includes(needle)
    )
  })
}

function setModel(val) {
  model.value = val
  trenutniUnos.value = val
}

function potvrdiUnos() {
  model.value = trenutniUnos.value
  selectRef.value.hidePopup()
}

function spremi() {
  console.log("intervencija: " + model.value)
}
</script>