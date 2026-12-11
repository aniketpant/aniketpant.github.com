---
author: Aniket
title: Simple Pricing Table
layout: post
type: post
category: note
tags:
  - Demo
  - Pricing Tables
demos:
  - simple-pricing-table
---

Yesterday I was browsing through [Design Curate](http://designcurate.com) and I found [this](http://designcurate.com/resource/pricing-tables).

It looked pretty nice, so I thought that I could replicate it and make a working demo. Here's what I made [the fiddle](http://jsfiddle.net/aniketpant/FGct5/).

The markup is like this.

## HTML

```html
<ul class="pricing-table">
  <li class="plan">
    <h2 class="plan-name">Basic</h2>
    <div class="content">
      <ul class="features">
        <li><strong>Full</strong> Email Support</li>
        <li><strong>25GB</strong> of Storage</li>
        <li><strong>5</strong> Domains</li>
        <li><strong>10</strong> Email Addresses</li>
      </ul>
      <hr>
      <p class="price">25</p>
      <p class="footnote">per month</p>
      <a href="#" class="button">Sign Up</a>
    </div>
  </li>
  <li class="plan">
    <h2 class="plan-name">Pro</h2>
    <div class="content">
      <ul class="features">
        <li><strong>Full</strong> Email Support</li>
        <li><strong>50GB</strong> of Storage</li>
        <li><strong>10</strong> Domains</li>
        <li><strong>20</strong> Email Addresses</li>
      </ul>
      <hr>
      <p class="price">49</p>
      <p class="footnote">per month</p>
      <a href="#" class="button">Sign Up</a>
    </div>
  </li>
  <li class="plan">
    <h2 class="plan-name">Premium</h2>
    <div class="content">
      <ul class="features">
        <li><strong>Full</strong> Email Support</li>
        <li><strong>Unlimited</strong> Storage</li>
        <li><strong>Unlimited</strong> Domains</li>
        <li><strong>50</strong> Email Addresses</li>
      </ul>
      <hr>
      <p class="price">79</p>
      <p class="footnote">per month</p>
      <a href="#" class="button">Sign Up</a>
    </div>
  </li>
</ul>
```

## CSS

```css
ul.pricing-table {
  display: flex;
  gap: 10px;
  align-items: stretch;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

ul.pricing-table li.plan {
  flex: 1 1 0;
  min-width: 0;
  box-shadow: 0 0 10px #999;
  transition: box-shadow 250ms linear;
  border-radius: 10px 10px 0 0;
  overflow: hidden;
}

/* The "Best Value!" badge sits on its own line above the plan name, so
   it never overlaps the header text at any width. */
ul.pricing-table li.plan:nth-of-type(2n) h2.plan-name {
  padding-top: 26px;
}

ul.pricing-table li.plan:nth-of-type(2n) h2.plan-name::after {
  background: #9eb550;
  color: #1c2607;
  line-height: 1.4;
  text-transform: uppercase;
  font-weight: 700;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  content: "Best Value!";
  padding: 2px 10px;
  border-radius: 999px;
  position: absolute;
  font-size: 0.6rem;
  white-space: nowrap;
}

ul.pricing-table li.plan div.content {
  background: #fff;
  color: #222;
  padding: 8px 10px;
  font-size: 0.78rem;
  line-height: 1.4;
}

ul.pricing-table li.plan div.content ul.features {
  list-style: none;
  margin: 0;
  padding: 0;
}

ul.pricing-table li.plan div.content ul.features li {
  margin: 2px 0;
  padding: 0;
}

ul.pricing-table li.plan div.content p.footnote {
  text-align: center;
  color: #595959;
  font-size: 0.75rem;
  margin: 4px 0;
}

ul.pricing-table li.plan div.content a.button {
  background: linear-gradient(90deg, #5f7a1e, #4e6a12);
  text-align: center;
  box-shadow: 0 0 2px #666;
  transition: background 250ms linear;
  text-shadow: 0 1px 1px rgb(0 0 0 / 0.35);
  border-radius: 5px;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-decoration: none;
  max-width: 110px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin: 10px auto;
  padding: 5px 10px;
  font-size: 0.85rem;
}

ul.pricing-table li.plan div.content a.button:hover { background: linear-gradient(90deg, #4e6a12, #5f7a1e) }

ul.pricing-table li.plan div.content p.price {
  text-align: center;
  font-weight: 700;
  font-size: 1.8rem;
  margin: 6px 0 0;
}

ul.pricing-table li.plan div.content p.price::before {
  top: -10px;
  left: -5px;
  content: "$";
  position: relative;
  font-size: 0.75em;
}

ul.pricing-table li.plan div.content strong { font-weight: 700 }

ul.pricing-table li.plan div.content hr { color: #eee; margin: 4px 0; }

ul.pricing-table li.plan h2.plan-name {
  position: relative;
  text-align: center;
  background: #222;
  font-weight: 700;
  border-radius: 10px 10px 0 0;
  color: #fff;
  padding: 10px 4px;
  font-size: 1rem;
  line-height: 1.4;
  margin: 0;
}

/* Tighter type on narrow widths so three plans fit a 390px phone
   without horizontal overflow. */
@media (max-width: 480px) {
  ul.pricing-table {
    gap: 6px;
  }

  ul.pricing-table li.plan div.content {
    font-size: 0.75rem;
    padding: 6px;
  }

  ul.pricing-table li.plan div.content p.price {
    font-size: 1.4rem;
  }

  ul.pricing-table li.plan div.content p.footnote {
    margin: 2px 0;
  }

  ul.pricing-table li.plan div.content a.button {
    margin: 6px auto;
  }

  ul.pricing-table li.plan h2.plan-name {
    font-size: 0.9rem;
  }
}
```