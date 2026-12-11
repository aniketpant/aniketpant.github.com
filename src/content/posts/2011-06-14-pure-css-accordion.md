---
author: Aniket
title: Pure CSS Accordion
layout: post
type: post
category: note
demos:
  - pure-css-accordion
---
This is a simple accordion made by using Pure CSS.

The HTML markup goes like this:

```html
<div id="main">
  <ul class="accordion">
    <li tabindex="0">
      <h2 class="tab">Link#1</h2>
      <p class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </p>
    </li>
    <li tabindex="0">
      <h2 class="tab">Link#2</h2>
      <p class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </p>
    </li>
    <li tabindex="0">
      <h2 class="tab">Link#3</h2>
      <p class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </p>
    </li>
    <li tabindex="0">
      <h2 class="tab">Link#4</h2>
      <p class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </p>
    </li>
  </ul>
</div>
```

And the CSS for it is:

```css
/* Collapsed tab titles run vertically so a narrow panel still shows the
   whole label; an open panel lays its title flat and reveals the text. */
.accordion {
  display: flex;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  max-width: 560px;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

.accordion li {
  flex: 0 0 auto;
  padding: 12px 8px;
  width: 56px;
  height: 160px;
  background: #2e6b9e;
  overflow: hidden;
  box-shadow: inset 0 0 10px rgb(0 0 0 / 0.25), 0 0 10px rgb(46 107 158 / 0.5);
  transition: width 0.5s ease-in-out, background 0.5s ease-in-out;
  cursor: pointer;
}

.accordion li:hover,
.accordion li:focus-within {
  width: 170px;
  background: #1f567f;
  box-shadow: 0 0 10px rgb(31 86 127 / 0.6);
}

.accordion li:first-child {
  border-radius: 10px 0 0 10px;
}

.accordion li:last-child {
  border-radius: 0 10px 10px 0;
}

.accordion li .tab {
  margin: 0;
  color: #fff;
  font-size: 0.9rem;
  line-height: 1.4;
  font-weight: 700;
  white-space: nowrap;
  writing-mode: vertical-rl;
}

.accordion li:hover > .tab,
.accordion li:focus-within > .tab {
  writing-mode: horizontal-tb;
  margin-bottom: 6px;
}

.accordion .info {
  display: none;
  margin: 0;
  color: #ffefa8;
  font-size: 0.78rem;
  line-height: 1.4;
}

.accordion li:hover > .info,
.accordion li:focus-within > .info {
  display: block;
}

/* Narrow frames keep all four panels: slimmer collapsed tabs plus a
   smaller open panel, so the row fits a 390px phone with room to spare. */
@media (max-width: 480px) {
  .accordion li {
    width: 44px;
    height: 150px;
    padding: 10px 6px;
  }

  .accordion li:hover,
  .accordion li:focus-within {
    width: 132px;
  }

  .accordion li .tab {
    font-size: 0.8rem;
  }

  .accordion .info {
    font-size: 0.75rem;
  }
}
```

[View Demo](https://developer.mozilla.org/en-US/demos/detail/pure-css-accordion/launch)