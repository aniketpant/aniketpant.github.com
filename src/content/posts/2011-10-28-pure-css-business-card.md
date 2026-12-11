---
author: Aniket
title: Pure CSS Business Card
layout: post
type: post
category: note
tags:
  - business card
  - CSS
  - pure
demos:
  - pure-css-business-card
---

I remember it was 2-3 days back when I was talking to a friend, and he was making this design for his theme on tumblr.

From what he had made, it was lots of things, like his desk and he had a business card sort of thing on it. So, I asked him that was he going to use CSS to recreate it. And to that, he said that he'll be using it as an image.

Because of what I saw, I got an idea to make something of this sort.

So, I'll move ahead and show you the code of how to make this nifty **Pure CSS Business Card**.

Here goes the HTML for it.

```html
<div class="business-card">
  <header>
    ☆
    › Your Name ‹
  </header>
  <footer>
    <span class="contact-title">
      Contact Me
    </span>
    <ul>
      <li>Say hi at hello@your-domain.com</li>
      <li>your-domain.com</li>
      <li>(+91) 987-654-3210</li>
    </ul>
  </footer>
</div>
```

And here is the simple CSS.

```css
/*-- The Card --*/
@import url(https://fonts.googleapis.com/css?family=Monoton&display=swap);
@import url(https://fonts.googleapis.com/css?family=Kreon:400,700&display=swap);

.business-card {
  margin: 0 auto;
  position: relative;
  width: 440px;
  max-width: 100%;
  height: 260px;
  background: #488CC7;
  box-shadow: 0 0 10px #999;
  overflow: hidden;
  border-radius: 10px;
}

.business-card .background-stripes {
  position: relative;
  background: #fff;
}

.business-card .background-stripes .stripe {
  position: absolute;
  transform: rotate(-45deg);
  transform-origin: 100% 100%;
  box-shadow: 0 0 2px #999;
}

.business-card .background-stripes .stripe-1 {
  width: 250px;
  height: 40px;
  left: -100px;
  top: -60px;
  background: #eee;
}

.business-card header {
  text-align: center;
  position: relative;
  font-size: 2.2em;
  z-index: 999;
  font-family: 'Monoton', cursive;
  color: #1a1a1a;
  text-shadow: 0 1px 0 rgba(255,255,255,0.25), 0 -1px 0 rgba(0,0,0,0.25);
  margin: 14px 0 0;
}

.business-card footer {
  text-align: center;
  position: relative;
  bottom: -18px;
  font-family: 'Kreon', serif;
  letter-spacing: 1px;
}

.business-card footer span.contact-title {
  background: rgba(255,255,255,0.5);
  margin-top: 20px;
  box-shadow: 0 0 2px #ccc, inset 0 0 0px #aaa;
  padding: 5px;
}

.business-card footer ul {
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  font-size: 0.9em;
  color: #111;
}

.business-card footer ul li {
  text-shadow: 0 1px 0 rgba(255,255,255,0.25), 0 -1px 0 rgba(0,0,0,0.25);
  margin: 2px 0;
}
```

The name uses `#1a1a1a` instead of plain `#222` so it keeps a 4.5:1 contrast on the card blue.