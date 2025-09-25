class CartComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.cartCount = 0;
  }

  connectedCallback() {
    this._render();
    this._addEventListeners();
  }

  _render() {

    // Add stylesheets
    {
      // root->stylesheet (style.css)
      const cssElem = document.createElement('link');
      cssElem.setAttribute('rel', 'stylesheet');
      cssElem.setAttribute('href', 'js/components/cart/style.css');
      this.shadowRoot.appendChild(cssElem);

      // root->stylesheet (font-awesome)
      const linkElem = document.createElement('link');
      linkElem.setAttribute('rel', 'stylesheet');
      linkElem.setAttribute('href', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.11.2/css/all.min.css');
      linkElem.setAttribute('integrity', 'sha256-+N4/V/SbAFiW1MPBCXnfnP9QSN3+Keu+NlB+0ev/YKQ=');
      linkElem.setAttribute('crossorigin', 'anonymous');
      this.shadowRoot.appendChild(linkElem);
    }

    // Define cart structure
    {
      // root->buttonContainerDiv
      this.buttonContainerDiv = document.createElement("div");
      this.buttonContainerDiv.className = "button-container show-drop-down";
      this.shadowRoot.appendChild(this.buttonContainerDiv);

      // root->buttonContainerDiv->cartButton
      this.cartButton = document.createElement("button");
      this.cartButton.className = "cart-button";
      this.cartButton.type = "button";
      this.buttonContainerDiv.appendChild(this.cartButton);

      // root->buttonContainerDiv->cartButton->icon
      this.icon = document.createElement("i");
      this.icon.className = "cart-icon fas fa-shopping-cart";
      this.cartButton.appendChild(this.icon);

      // root->buttonContainerDiv->cartButton->cartCount
      this.cartCount = document.createElement("span");
      this.cartCount.className = "cart-count show";
      this.cartCount.innerText = "22";
      this.cartButton.appendChild(this.cartCount)

      // root->buttonContainerDiv->dropDownContainer
      this.dropDownContainer = document.createElement("div");
      this.dropDownContainer.className = "drop-down-container empty";
      this.buttonContainerDiv.appendChild(this.dropDownContainer);

      // root->buttonContainerDiv->dropDownContainer
      this.dropDownContainer.appendChild(this._getEmptyCard());
    }

  }

  _getEmptyCard() {
    const dropDownCard = document.createElement("div");
    dropDownCard.className = "drop-down-card";

    // dropDownCard->nothingHereText
    const nothingHereText = document.createElement("text");
    nothingHereText.className = "default-card-text";
    nothingHereText.innerText = "Your cart is empty";
    dropDownCard.appendChild(nothingHereText);

    return dropDownCard;
  }

  _addEventListeners() {
    this.cartButton.addEventListener('click', () => {
      this._handleCartClick();
    });

    window.addEventListener('click', (e) => {
      const path = e.composedPath ? e.composedPath() : [];
      const clickedInside = path.includes(this.buttonContainerDiv);
      if (!clickedInside) {
        this._closeDropdown();
      }
    });
  }

  _handleCartClick() {
    this.buttonContainerDiv.classList.toggle("show-drop-down");
  }

  _closeDropdown() {
    this.buttonContainerDiv.classList.remove("show-drop-down")
  }
}

customElements.define('cart-component', CartComponent);
