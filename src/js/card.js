export class Card {
  constructor(cards = {}, allowedCards = ["todo", "in-progress", "done"]) {
    this.cards = cards;
    this.allowedCards = allowedCards;
    this.nextElement = undefined;
    allowedCards.forEach((column) => {
      if (!this.cards[column]) {
        this.cards[column] = [];
      }
    });
  }

  getCards() {
    return this.cards;
  }

  addCard(name, card) {
    if (!this.allowedCards.includes(name)) {
      throw Error(`Wrong column ${name}!`);
    }

    this.cards[name].push(card);
    this.render();
  }

  deleteCard(name, index) {
    this.cards[name].splice(index, 1);
    this.render();
  }

  render() {
    Object.keys(this.cards).forEach((column) => {
      const cards = this.cards[column];
      const container = document.querySelector(`.${column}`);
      container.textContent = "";

      cards.forEach((card, id) => {
        container.insertAdjacentHTML(
          "beforeend",
          `
          <div class="task" data-id="${id}" data-column="${column}">
            <span class="text">${card.text}</span>
            <button class="close">
              <span class="cross">×</span>
            </button>
          </div>
        `,
        );
      });

      Array.from(container.querySelectorAll(".task")).forEach((task) => {
        task.draggable = true;
        task.addEventListener("dragstart", this.dragStart.bind(this));
        task.addEventListener("dragend", this.dragEnd.bind(this));
      });

      container.addEventListener("dragover", this.dragOver.bind(this));
    });

    Array.from(document.querySelectorAll(".close")).forEach((closeBtn) => {
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.deleteCard(
          e.currentTarget.closest(".task").dataset.column,
          e.currentTarget.closest(".task").dataset.id,
        );
      });
    });
  }

  dragStart(e) {
    const ghostEl = e.target.cloneNode(true);

    ghostEl.classList.add("draggedGhost");
    document.body.append(ghostEl);
    e.dataTransfer.setDragImage(ghostEl, e.offsetX, e.offsetY);

    e.target.classList.add("dragged");
  }

  dragEnd(e) {
    Array.from(document.querySelectorAll(".dragged")).forEach((el) => {
      el.classList.remove("dragged");
    });
    document.querySelector(".draggedGhost").remove();

    if (this.nextElement) {
      const currentElement = e.target.closest(".task");
      if (this.nextElement.column === currentElement.dataset.column && this.nextElement.id > currentElement.dataset.id) {
        this.nextElement.id--;
      }
      this.insertBefore(
        currentElement.dataset.id,
        this.nextElement.id,
        currentElement.dataset.column,
        this.nextElement.column,
      );
      this.nextElement = undefined;
    }
  }

  getNextElement(cursorPosition, currentElement) {
    if (!currentElement) {
      return null;
    }

    const currentElementCoord = currentElement.getBoundingClientRect();
    const currentElementCenter = currentElementCoord.y + currentElementCoord.height / 2;

    return cursorPosition < currentElementCenter
      ? currentElement
      : currentElement.nextElementSibling;
  }

  dragOver(e) {
    e.preventDefault();

    const activeElement = document.querySelector(".dragged");
    const parentElement = e.target.classList.contains("tasks") ? e.target : e.target.closest(".tasks");
    const currentElement = e.target.closest(".task");
    const isMoveable = activeElement !== currentElement && parentElement;

    if (!isMoveable) {
      return;
    }

    const nextElement = this.getNextElement(e.clientY, currentElement);

    if ((nextElement && activeElement === nextElement.previousElementSibling) || activeElement === nextElement) {
      return;
    }

    const nextId = nextElement ? nextElement.dataset.id : null;

    this.nextElement = {
      id: nextId,
      column: parentElement.closest(".container").dataset.column,
    };
    parentElement.insertBefore(activeElement, nextElement);
  }

  insertBefore(indexFrom, indexTo, columnFrom, columnTo) {
    if (indexFrom === indexTo && columnFrom === columnTo) {
      return;
    }

    const element = this.cards[columnFrom].splice(indexFrom, 1)[0];
    if (indexTo === null) {
      this.cards[columnTo].push(element);
    } else {
      this.cards[columnTo].splice(indexTo, 0, element);
    }
    this.render();
  }
}
