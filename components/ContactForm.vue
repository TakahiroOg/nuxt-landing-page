<script setup lang="ts">
import { validateContact, type ContactForm, type ContactErrors } from '~/composables/validateContact'

const form = reactive<ContactForm>({ name: '', email: '', message: '' })
const errors = ref<ContactErrors>({})
const sent = ref(false)

function submit() {
  errors.value = validateContact(form)
  // Demo only: a real project would POST to an API route here.
  sent.value = Object.keys(errors.value).length === 0
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <p v-if="sent" class="ok" role="status">Thanks, {{ form.name }}! This is a demo form, so nothing was sent.</p>
    <template v-else>
      <label for="name">Name</label>
      <input id="name" v-model="form.name" autocomplete="name" :aria-invalid="!!errors.name" aria-describedby="name-err" />
      <small id="name-err" class="err">{{ errors.name }}</small>

      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errors.email" aria-describedby="email-err" />
      <small id="email-err" class="err">{{ errors.email }}</small>

      <label for="message">Message</label>
      <textarea id="message" v-model="form.message" rows="4" :aria-invalid="!!errors.message" aria-describedby="message-err" />
      <small id="message-err" class="err">{{ errors.message }}</small>

      <button type="submit" class="btn">Request a demo</button>
    </template>
  </form>
</template>
