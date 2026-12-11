---
author: Aniket
title: New CSS Trick
layout: post
type: post
category: note
tags:
  - CSS
  - Trick
demos:
  - new-css-trick
---

This was something I was trying for sometime. Finally it's working.

```css
.shift {
  list-style: none;
  display: inline-block;
}

.shift li {
  background: orangered;
  width: 0%;
  display: block;
  transition: all 0.125s ease-in-out;
}

.shift li:hover,
.shift li:focus-within {
  width: 100%;
  transition: all 0.25s ease-in-out;
}

.shift li a {
  text-transform: uppercase;
  display: block;
  color: #000;
  font-size: 1em;
  margin: 0.5em;
  padding: 0.5em;
  text-decoration: none;
  white-space: nowrap;
}
```

Here is the HTML.

```html
<ul class="shift">
  <li><a href="#">Hover over me</a></li>
  <li><a href="#">Hover over me too</a></li>
</ul>
```

I tried this yesterday but when I had inserted blank spaces in the anchor element, since the li element is set with a 0% width in the beginning, the text was getting wrapped.

The `:focus-within` beside `:hover` gives keyboard and touch users the same grow effect with the author's timing.

A while back I showed it to [Harry Roberts](http://csswizardry.com). Thanks to him, this thing is done. I just needed the following code in the anchor element.

    white-space: nowrap