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
      <a href="#">Link#1</a>
      <span class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </span>
    </li>
    <li tabindex="0">
      <a href="#">Link#2</a>
      <span class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </span>
    </li>
    <li tabindex="0">
      <a href="#">Link#3</a>
      <span class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </span>
    </li>
    <li tabindex="0">
      <a href="#">Link#4</a>
      <span class="info">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ac felis risus, nec fringilla orci.
      </span>
    </li>
  </ul>
</div>
```

And the CSS for it is:

```css
.accordion {
  display: flex;
  margin: auto;
  padding: 0;
  list-style: none;
  max-width: 560px;
  text-rendering: geometricPrecision;
  font-family: 'Constantia', Georgia, serif;
}

.accordion li {
  flex: 0 0 auto;
  padding: 12px;
  width: 56px;
  height: 150px;
  max-height: 200px;
  background: #659EC7;
  overflow: hidden;
  box-shadow: inset 0px 0px 10px #ccc, 0px 0px 10px #659EC7;
  transition: all 0.5s ease-in-out;
}

.accordion li:hover,
.accordion li:focus-within {
  width: 150px;
  background: #488AC7;
  box-shadow: 0px 0px 10px #488AC7;
  transform: scale(1.05);
  transition: all 0.6s ease-in-out;
}

.accordion li:first-child {
  border-radius: 10px 0px 0px 10px;
}

.accordion li:last-child {
  border-radius: 0px 10px 10px 0px;
}

.accordion li:first-child:hover,
.accordion li:first-child:focus-within {
  border-radius: 0px;
  transform: scale(1.05) rotate(-2deg);
}

.accordion li:last-child:hover,
.accordion li:last-child:focus-within {
  border-radius: 0px;
  transform: scale(1.05) rotate(2deg);
}

.accordion li a {
  display: inline-block;
  color: #fefefe;
  text-decoration: none;
  text-shadow: 0px 0px 1px #000, 0px 0px 1px #333;
  font-size: 15px;
  white-space: nowrap;
  cursor: default;
}

.accordion .info {
  display: none;
  color: #FFF8C6;
  font-size: 12px;
  line-height: 20px;
}

.accordion li:hover > .info,
.accordion li:focus-within > .info {
  display: block;
}
```

[View Demo](https://developer.mozilla.org/en-US/demos/detail/pure-css-accordion/launch)