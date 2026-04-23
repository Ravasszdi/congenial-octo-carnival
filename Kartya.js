export class Kartya {
  #termek;

  constructor(parentElem, termek = { id, price, name, description, img }) {
    this.parentElem = parentElem;
    this.#termek = termek;
  }

  display(isAdmin = false) {
    if (isAdmin) {
      this.admin_disp();
    } else {
      this.user_disp();
    }
  }

  user_disp() {
    this.parentElem.innerHTML = `
        <h4>${this.#termek.title}</h4>
        <img src="${this.#termek.image}" alt="Sötétedik oda kint!">
        <p>${this.#termek.category}</p>
        <p>${this.#termek.price}</p>
        <p>${this.#termek.description}</p>
        <p>${this.#termek.rating.rate}|${this.#termek.rating.count}</p>
        `;
  }

  admin_disp() {
    this.parentElem.innerHTML = `
        <h4>${this.#termek.username}</h4>
        <p>${this.#termek.email}</p>
        `;
  }
}
