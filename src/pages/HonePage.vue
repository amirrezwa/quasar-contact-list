<template>
  <q-page class="q-pa-md">
    <q-btn color="primary" label="Add Contact" @click="showAddModal = true" class="q-mb-md" />

    <div class="q-gutter-md">
      <ContactCard
        v-for="contact in contactsStore.contacts"
        :key="contact.id"
        :contact="contact"
        @delete="contactsStore.deleteContact"
      />
    </div>

    <q-dialog v-model="showAddModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <h3>Add New Contact 🚀</h3>

          <q-form @submit.prevent="submitForm" ref="formRef">
            <q-input
              filled
              v-model="contact.name"
              label="Name"
              lazy-rules
              :rules="[(val) => !!val || 'Name is required']"
              class="q-mb-md"
            />

            <q-input
              filled
              v-model="contact.email"
              label="Email"
              lazy-rules
              :rules="[(val) => !!val || 'Email is required']"
              class="q-mb-md"
            />

            <q-input
              filled
              v-model="contact.phone"
              label="Phone"
              lazy-rules
              :rules="[(val) => !!val || 'Phone is required']"
              class="q-mb-md"
            />

            <div class="q-mt-md flex justify-end">
              <q-btn
                flat
                label="Cancel"
                color="secondary"
                @click="showAddModal = false"
                class="q-mr-sm"
              />
              <q-btn type="submit" color="primary" label="Add Contact" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useContactsStore } from 'src/stores/Contact';
import type { Contact } from 'src/models/Contact';
import { uid, type QForm } from 'quasar';
import ContactCard from 'src/components/ContactCard.vue';

const contactsStore = useContactsStore();
const showAddModal = ref(false);
const formRef = ref<QForm | null>(null);

const contact = ref<Contact>({
  id: '',
  name: '',
  email: '',
  phone: '',
});

onMounted(() => {
  contactsStore.loadFromLocalStorage();
});

const submitForm = () => {
  if (formRef.value?.validate()) {
    contact.value.id = uid();
    contactsStore.addContact(contact.value);

    contact.value = { id: '', name: '', email: '', phone: '' };
    showAddModal.value = false;
  }
};
</script>
