<template>
  <q-card>
    <q-card-section>
      <div class="text-h6">{{ contact.name }}</div>
      <div>{{ contact.phone }}</div>
      <div>{{ contact.email }}</div>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat label="Edit" color="primary" @click="$router.push(`/edit/${contact.id}`)" />
      <q-btn flat label="Delete" color="negative" @click="$emit('delete', contact.id)" />
    </q-card-actions>
  </q-card>
</template>

<script lang="ts" setup>
import type { Contact } from 'src/models/Contact';

defineProps<{
  contact: Contact;
}>();
</script>
