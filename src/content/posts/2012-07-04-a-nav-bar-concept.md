---
author: Aniket
title: A Nav Bar Concept
layout: post
type: post
category: essay
tags:
  - Animation
  - CSS3
demos:
  - a-nav-bar-concept
---

I guess I saw this thing somewhere before but finally I am bringing it to life.

This is the starting point. Let's just put out the HTML markup we will use to create this demo.

```html
<!-- The nav element starts here -->
<nav>
  <!-- This list of links begin here -->
  <ul class='nav'>
    <li><a href='#'>Link 1</a></li>
    <li><a href='#'>Link 2</a></li>
    <li><a href='#'>Link 3</a></li>
    <li><a href='#'>Link 4</a></li>
  </ul>
  <!-- List of links end here -->
</nav>
<!-- End of the nav element -->
```

So, let's begin with the CSS code.

We will import, *Squada One*, the font we are going to use from the Google Webfonts API.
And then we will create the basic look of the nav element.

```css
/* Importing the font family */
@import url(https://fonts.googleapis.com/css?family=Squada+One&display=swap);

/* The Nav Element */
nav {
  display: block;
  width: 100%;
  max-width: 560px;
  margin: 0;
  background: #d23515;
  box-shadow: inset 0 0 0 2px #b32d12;
  border-top: 20px solid #c33113;
  border-bottom: 20px solid #c33113;
}
```

Then we will put together the styling for the list of links.

```css
/* Styling the list of links */
.nav {
  margin: 0.333em 1em;
  padding: 0;
  list-style: none;
  text-align: center;
}

/* The li element which contains the links */
.nav li {
  display: inline-block;
  transform: skew(-10deg);
}
```

And now it's time to style the links.

```css
/* This is how the link will be done */
.nav a {
  display: block;
  text-decoration: none;
  text-transform: uppercase;
  font-family: 'Squada One', sans-serif;
  font-size: 1.4em;
  color: #fff;
  /* #d23c1c (was #e94220) so white text keeps 4.5:1. Same hue family. */
  background: #d23c1c;
  padding: 0.7em;
  box-shadow: 1px 1px 1px #b32d12;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5), 0 -1px 0 rgba(255, 255, 255, 0.5);
  transition: all 100ms linear; /* Transitions set for each state */
}

/* So, let's change it on hover (and on keyboard focus, same look). */
.nav a:hover,
.nav a:focus-visible {
  background: #b32d12;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5), 0 -1px 0 rgba(255, 255, 255, 0.5);
}

/* And here's how it will look on clicking */
.nav a:active {
  background: #222;
  transition: all 250ms linear; /* Increased the duration */
}
```

The link red is darkened a touch (`#d23c1c`) so the white text keeps a 4.5:1 contrast, and the hover rule also covers keyboard focus.

And now we are going to put in the finish touches with the most important part. **The animation.**

The keyframes look like this.

```css
@keyframes flicker {
  0% {
    background: #d23c1c;
  }
  50% {
    background: #b32d12;
  }
  100% {
    background: #b32d12;
  }
}
```

And let's complete the whole act by fitting in the keyframes to the links.

```css
/* Animation queued in */
.nav li a {
  animation: flicker 1 500ms linear;
}

/* A little delay for the first link */
.nav li:nth-of-type(n) a {
  animation-delay: 500ms;
}

/* A little more for the second one */
.nav li:nth-of-type(2n) a {
  animation-delay: 1000ms;
}

/* Some more coming in for the third link */
.nav li:nth-of-type(3n) a {
  animation-delay: 1500ms;
}

/* And the last one comes last */
.nav li:nth-of-type(4n) a {
  animation-delay: 2000ms;
}
```

If you liked my post, then it would be great if you [upvote it on HN](http://news.ycombinator.com/item?id=4200316). And we're done. Our little demo is ready.

If you're looking for the complete code for it, [take a look at the gist](https://gist.github.com/3048534).

[View Demo](http://codepen.io/aniketpant/details/4/4)