import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Contact } from 'src/models/Contact';

export const useContactsStore = defineStore('contacts', () => {
  const contacts = ref<Contact[]>([]);

  const addContact = (contact: Contact) => {
    contacts.value.push(contact);
    saveToLocalStorage();
  };

  const deleteContact = (id: string) => {
    contacts.value = contacts.value.filter((c) => c.id !== id);
    saveToLocalStorage();
  };

  const updateContact = (updatedContact: Contact) => {
    const index = contacts.value.findIndex((c) => c.id === updatedContact.id);
    if (index !== -1) {
      contacts.value[index] = updatedContact;
      saveToLocalStorage();
    }
  };

  const saveToLocalStorage = () => {
    localStorage.setItem('contacts', JSON.stringify(contacts.value));
  };

  const loadFromLocalStorage = () => {
    const data = localStorage.getItem('contacts');
    if (data) contacts.value = JSON.parse(data) as Contact[];
  };

  return { contacts, addContact, deleteContact, updateContact, loadFromLocalStorage };
});
