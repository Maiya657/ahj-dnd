export class Form {
  constructor(card, allowedCards = ["todo", "in-progress", "done"]) {
    this.card = card;
    this.allowedCards = allowedCards;
  }

  initialize() {
    const btns = Array.from(document.querySelectorAll(".add-card-btn"));

    btns.forEach((btn) => {
      btn.addEventListener("click", this.addCardBtnClick.bind(this));
    });
  }

  addCardBtnClick(e) {
    e.preventDefault();
    e.target.classList.add("hidden");
    this.renderForm(e.target.closest(".container"));
  }

  renderForm(parent) {
    Array.from(parent.querySelectorAll(".formWrapper")).forEach((el) => {
      el.remove();
    });

    parent.insertAdjacentHTML(
      "beforeend",
      `
      <div class="formWrapper">
        <form class="myForm">
          <textarea name="text" class="textfield" placeholder="Enter text for card."></textarea>
          <button type="submit" class="formBtn create">Add Card</button>
          <button class="cross close_form">\u2715</button>
        </form>
      </div>
    `,
    );

    parent
      .querySelector(".myForm")
      .addEventListener("submit", this.addFormSubmit.bind(this));
    parent
      .querySelector(".close_form")
      .addEventListener("click", this.closeFormClick.bind(this));
    parent.querySelector(".textfield").focus();
  }

  addFormSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const formObject = Object.fromEntries(data.entries());
    const container = e.target.closest(".container");
    const formName = container.dataset.column;

    if (formObject.text) {
      this.card.addCard(formName, formObject);
    }

    container.querySelector(".formWrapper").remove();
    container.querySelector(".add-card-btn").classList.remove("hidden");
  }

  closeFormClick(e) {
    e.preventDefault();

    const container = e.target.closest(".container");
    container.querySelector(".formWrapper").remove();
    container.querySelector(".add-card-btn").classList.remove("hidden");
  }
}
