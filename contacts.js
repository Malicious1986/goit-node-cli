import fs from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import DetectEncoding from "detect-file-encoding-and-language";
import { v4 as uuid } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contactsPath = path.join(__dirname, "db", "contacts.json");

export async function readContacts() {
  try {
    const encoding = await DetectEncoding(contactsPath);
    const file = await fs.readFile(contactsPath, encoding);
    return JSON.parse(file);
  } catch (error) {
    throw new Error(`Failed to read contacts: ${error.message}`);
  }
}

export async function writeContact(file) {
  await fs.writeFile(contactsPath, file);
}

export async function listContacts() {
  const contacts = await readContacts();
  return contacts;
}

export async function getContactById(contactId) {
  const contacts = await readContacts();
  const contactById =
    contacts.find((contact) => contact.id === contactId) ?? null;

  return contactById;
}

export async function removeContact(contactId) {
  const contactToRemove = await getContactById(contactId);

  if(!contactToRemove) {
    return null;
  }

  const contacts = await readContacts();
  const updatedContacts = contacts.filter(
    (contact) => contact.id !== contactId,
  );

  await writeContact(JSON.stringify(updatedContacts));

  return contactToRemove;
}

export async function addContact(name, email, phone) {
  const contacts = await readContacts();
  const newContact = {
    id: uuid(),
    name,
    email,
    phone,
  };
  contacts.push(newContact);
  await writeContact(JSON.stringify(contacts));

  return newContact;
}
