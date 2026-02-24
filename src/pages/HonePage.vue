<template>
  <q-page class="q-pa-md">
    <q-btn color="primary" label="Add Contact" @click="showAddModal = true" class="q-mb-md" />

    <div class="q-gutter-md">
      <ContactCard
        v-for="contact in contactsStore.contacts"
        :key="contact.id"
        :contact="contact"
        @delete="confirmDelete"
        @edit="openEditModal"
      />
    </div>

    <!-- ================= ADD MODAL ================= -->
    <q-dialog v-model="showAddModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <h3>Add New Contact</h3>

          <q-form @submit.prevent="submitAddForm" ref="formRef">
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
              <q-btn flat label="Cancel" color="secondary" @click="closeAddModal" class="q-mr-sm" />
              <q-btn type="submit" color="primary" label="Add Contact" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- ================= EDIT MODAL ================= -->
    <q-dialog v-model="showEditModal">
      <q-card style="min-width: 400px" v-if="editingContact">
        <q-card-section>
          <h3>Edit Contact ✏️</h3>

          <q-form @submit.prevent="submitEditForm" ref="editFormRef">
            <q-input
              filled
              v-model="editingContact.name"
              label="Name"
              lazy-rules
              :rules="[(val) => !!val || 'Name is required']"
              class="q-mb-md"
            />

            <q-input
              filled
              v-model="editingContact.email"
              label="Email"
              lazy-rules
              :rules="[(val) => !!val || 'Email is required']"
              class="q-mb-md"
            />

            <q-input
              filled
              v-model="editingContact.phone"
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
                @click="closeEditModal"
                class="q-mr-sm"
              />
              <q-btn type="submit" color="primary" label="Save Changes" />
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
import { uid, type QForm, Dialog, Notify } from 'quasar';
import ContactCard from 'src/components/ContactCard.vue';

const contactsStore = useContactsStore();

onMounted(() => {
  contactsStore.loadFromLocalStorage();
});

/* ================= ADD ================= */

const showAddModal = ref(false);
const formRef = ref<QForm | null>(null);

const contact = ref<Contact>({
  id: '',
  name: '',
  email: '',
  phone: '',
});

const submitAddForm = () => {
  if (formRef.value?.validate()) {
    contact.value.id = uid();
    contactsStore.addContact({ ...contact.value });

    contact.value = { id: '', name: '', email: '', phone: '' };
    showAddModal.value = false;

    Notify.create({
      message: 'Contact added successfully ✅',
      color: 'positive',
    });
  }
};

const closeAddModal = () => {
  showAddModal.value = false;
  contact.value = { id: '', name: '', email: '', phone: '' };
};

/* ================= EDIT ================= */

const showEditModal = ref(false);
const editingContact = ref<Contact | null>(null);
const editFormRef = ref<QForm | null>(null);

const openEditModal = (contactItem: Contact) => {
  editingContact.value = { ...contactItem };
  showEditModal.value = true;
};

const submitEditForm = () => {
  if (editFormRef.value?.validate() && editingContact.value) {
    contactsStore.updateContact(editingContact.value);
    closeEditModal();

    Notify.create({
      message: 'Contact updated successfully ✏️',
      color: 'info',
    });
  }
};

const closeEditModal = () => {
  showEditModal.value = false;
  editingContact.value = null;
};

/* ================= CONFIRM DELETE ================= */

const confirmDelete = (id: string) => {
  const contact = contactsStore.contacts.find((c) => c.id === id);

  Dialog.create({
    title: 'Delete Contact',
    message: `Are you sure you want to delete "${contact?.name}"?`,
    ok: {
      label: 'Delete',
      color: 'negative',
    },
    cancel: {
      label: 'Cancel',
      flat: true,
    },
    persistent: true,
  }).onOk(() => {
    contactsStore.deleteContact(id);

    Notify.create({
      message: 'Contact deleted 🗑',
      color: 'negative',
    });
  });
};
</script>
