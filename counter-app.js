/**
 * Copyright 2026 Elijah Knarr
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";

/**
 * `counter-app`
 * 
 * @demo index.html
 * @element counter-app
 */
export class CounterApp extends DDDSuper(I18NMixin(LitElement)) {

  static get tag() {
    return "counter-app";
  }

  constructor() {
    super();
    this.title = "";
    this.t = this.t || {};
    this.t = {
      ...this.t,
      title: "Title",
    };
    this.registerLocalization({
      context: this,
      localesPath:
        new URL("./locales/counter-app.ar.json", import.meta.url).href +
        "/../",
    });
    this.count = 0;
  }
  // Lit reactive properties
  static get properties() {
    return {
      ...super.properties,
      title: { type: String },
      count: { type: Number, reflect: true },
    };
  }

  // Lit scoped styles
  static get styles() {
    return [super.styles,
    css`
      :host {
        display: block;
        color: var(--ddd-theme-primary);
        background-color: var(--ddd-theme-default-nittanyNavy);
        font-family: var(--ddd-font-navigation);
      }
        
      /* Change color at 18 and font size at 21 */
      :host([count="18"]) h3{
        color: var(--ddd-theme-default-keystoneYellow);
      }
      :host([count="21"]) h3{
        font-size: var(--counter-app-label-font-size, var(--ddd-font-size-l));
      }

      .wrapper {
        margin: var(--ddd-spacing-2);
        padding: var(--ddd-spacing-4);
      }
      h3 span {
        font-size: var(--counter-app-label-font-size, var(--ddd-font-size-s));
      }
    `];
  }

  // Lit render the HTML 

  /* shows the range of the counter */
  render() {
    return html`
      
      
      <confetti-container id="confetti">
<div class="wrapper">
  <h3>${this.count}</h3>
  
 

  <p class="range">
  Min: ${this.minimum} | Max: ${this.maximum}
</p>

  <button @click=${this.decrement} ?disabled=${this.atMin}>-</button>
  <button @click=${this.increment} ?disabled=${this.atMax}>+</button>


  <slot></slot>
  
  </div>
  </confetti-container>
  `;
  }

  decrement() {
    this.count--;
  }
  increment() {
    this.count++;
  }
  
  updated(changedProperties) {
  if (super.updated) {
    super.updated(changedProperties);
  }

  // only react when count changes
  if (changedProperties.has("count")) {
    const oldVal = changedProperties.get("count");

    // fire when we *hit* 21 (transition), not on every render
    if (this.count === 21 && oldVal !== 21) {
      this.makeItRain();
    }
  }
}

makeItRain() {
  import("@haxtheweb/multiple-choice/lib/confetti-container.js").then(() => {
    setTimeout(() => {
      const confetti = this.shadowRoot?.querySelector("#confetti");
      if (confetti) confetti.setAttribute("popped", "");
    }, 0);
  });
}

  minimum = -10;
  maximum = 30;

  get atMin() {
    return this.count <= this.minimum;
  }
  get atMax() {
    return this.count >= this.maximum;
  }

  /**
   * haxProperties integration via file reference
   */
  static get haxProperties() {
    return new URL(`./lib/${this.tag}.haxProperties.json`, import.meta.url)
      .href;
  }
}

globalThis.customElements.define(CounterApp.tag, CounterApp);