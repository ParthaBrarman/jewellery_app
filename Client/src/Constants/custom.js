class Inject {
  constructor(selector) {
    this.target = document.querySelector(selector);
    if (!this.target) {
      throw new Error(`Element with selector "${selector}" not found.`);
    }
  }

  text(content) {
    this.target.textContent = content;
    return this;
  }

  // Inject HTML
  html(content) {
    this.target.innerHTML = content;
    return this;
  }

  append(content) {
    this.target.insertAdjacentHTML("beforeend", content);
    return this;
  }

  addClass(className) {
    this.target.classList.add(className);
    return this;
  }

  removeClass(className) {
    this.target.classList.remove(className);
    return this;
  }
}

// Usage:
const injector = new Inject("#myDiv");
injector
  .text("Hello World!") // sets text
  .addClass("highlight") // adds a class
  .append("<p>Appended paragraph</p>"); // appends HTML



  class Loader extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css?family=Oswald:200,300,400,500,600,700&display=swap');

        :root {
          --size: calc(100vw / 5);
          --neon: GoldenRod;
          --background: black;
          --timer: 1s;
          font-size: calc(1.75vw + 1.75vh);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @keyframes animate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .wrapper {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background-color: var(--background);
          color: white;
        }

        .loader {
          position: absolute;
          width: var(--size);
          height: var(--size);
          animation: animate calc(var(--timer) * 3) linear infinite;
        }

        .loader span {
          position: absolute;
          inset: calc(var(--size) * 0.1);
          background: var(--background);
          border-radius: 50%;
        }

        div[class*='segment']:before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(to top, transparent, var(--neon));
          background-size: calc(var(--size) * 0.5) calc(var(--size) * 0.6);
          background-repeat: no-repeat;
          border-top-left-radius: calc(var(--size) * 0.5);
          border-bottom-left-radius: calc(var(--size) * 0.5);
        }

        .segment1 { animation-delay: calc(var(--timer) * -0); }
        .segment2 { animation-delay: calc(var(--timer) * -1); }
        .segment3 { animation-delay: calc(var(--timer) * -2); }

        .loader i {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: calc(var(--size) * 0.1);
          height: calc(var(--size) * 0.1);
          background: var(--neon);
          border-radius: 50%;
          box-shadow:
            0 0 calc(var(--size) * 0.1) var(--neon),
            0 0 calc(var(--size) * 0.2) var(--neon),
            0 0 calc(var(--size) * 0.3) var(--neon),
            0 0 calc(var(--size) * 0.4) var(--neon),
            0 0 calc(var(--size) * 0.5) var(--neon);
        }
      </style>

      <div class="wrapper" id="loaderMN"></div>
    `;

      this.htmlRender();
    }

    htmlRender() {
      const renderWrp = this.shadowRoot.getElementById("loaderMN");
      renderWrp.innerHTML = `
      <div class="loader segment1"><span></span><i></i></div>
      <div class="loader segment2"><span></span><i></i></div>
      <div class="loader segment3"><span></span><i></i></div>
    `;
    }
  }

  customElements.define("loader-component", Loader);
