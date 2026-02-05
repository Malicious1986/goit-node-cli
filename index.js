import { program } from "commander";
import {
  addContact,
  getContactById,
  listContacts,
  removeContact,
} from "./contacts.js";
program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  let result;

  switch (action) {
    case "list":
      result = await listContacts();
      break;

    case "get":
      result = await getContactById(id);
      break;

    case "add":
      result = await addContact(name, email, phone);
      break;

    case "remove":
      result = await removeContact(id);
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }

  console.log(result);
}

invokeAction(options);
