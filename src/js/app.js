import { Card } from "./card";
import { Form } from "./form";
import { Storage } from "./localStorage";

const storage = new Storage(localStorage);
const card = new Card(storage.getTasks());
const form = new Form(card);

document.addEventListener("DOMContentLoaded", () => {
  form.initialize();
  card.render();
});

window.addEventListener("beforeunload", () => {
  storage.setTasks(card.getCards());
});
