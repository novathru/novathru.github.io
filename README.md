# Nova

> **Voice in. Order out.**
> Nova takes drive-thru orders the way guests talk — priced and sent to your POS.

**[Website](https://novathru.github.io)** · **[Hear it take an order](https://novathru.github.io/#demo)** · **[Book a demo](https://github.com/novathru)**

---

## Contents

- [How it works](#how-it-works)
- [Live demo](#live-demo)
- [Integrations](#integrations)
- [Features](#features)
- [Operations](#operations)
- [Platform](#platform)
- [Contact](#contact)

---

## How it works

_From hello to the kitchen ticket in four steps._

1. **Greets every car** — says hello the moment a car pulls up.
   - The car is detected by your speaker, so nobody has to press a button.
   - The greeting plays in your own recorded voice, in the restaurant's first language.
2. **Listens naturally** — waits through pauses, never talks over.
   - Listening is tuned to your menu's words, so "medium" isn't heard as "Miriam".
   - When a line comes through unclear, Nova asks again instead of guessing.
3. **Builds the order** — matched to your menu, item by item.
   - Asks for whatever is missing: a size, a side, a drink.
   - Offers a swap when an item is sold out — "Sorry, we don't have that. Would this work?"
4. **Sends it to the POS** — sent the moment the guest is done.
   - Priced by your POS, so totals always match the register.
   - Printed in your kitchen like any other order.

Every step:

- Runs on the speaker you have
- Checks the order against your live menu
- Lets your crew step in at any moment

## Live demo

_A sold-out item, an upsell, a change of mind._

▶ **[Hear Nova take an order](https://novathru.github.io/#demo)** — about a minute, sound on.

One real visit, played back as it happened:

- **Who has the lane** — the badge shows whether the guest or Nova is talking, with a live equalizer.
- **The menu board** — items light up as they're said, and ordered ones get their count.
- **The running total** — the order and its price update turn by turn.
- **What Nova handled** — short tags call out the sold-out swap, the upsell and the change of mind.

## Integrations

_Connects to your speaker and POS. No new hardware._

| Drive-thru audio            | Point of sale              |
| --------------------------- | -------------------------- |
| **HME** — speaker & headset | **Brink** — menu & orders  |
| **QD** — speaker & headset  | **Xenial** — menu & orders |
|                             | **Aloha** — menu & orders  |
|                             | **RBI** — menu & orders    |

Audio flows in and out through your existing speaker; menus and orders sync both ways with your POS.

What runs on its own:

- **Menu sync** — items, sizes and prices come from your POS and stay current.
- **Live availability** — sold-out items stop being offered, and an alternative is suggested.
- **Orders to the kitchen** — confirmed orders are priced and sent on their own. No re-keying.
- **Self-healing links** — dropped links reconnect; a car mid-order goes to your crew.

## Features

_Pauses, changes of mind, sold-outs, any language._

- **Natural turn-taking** — waits through "uh… actually" and answers the moment the guest is done.
  - Words that come after Nova has started are carried into the next turn, not lost.
- **Your languages** — English and Spanish built in, more as you need.
  - Each restaurant sets its languages; Nova follows whichever one the guest speaks.
  - Menu names stay as they are on your board, matched by meaning in any language.
- **Your real menu** — synced from your POS. Only sells what's in stock.
  - Items, sizes, choices and prices come straight from your menu — nothing is made up.
- **Smart upsells** — offered once, never pushy. Each kind can be switched on per restaurant:
  - **Combo** — "Make it a combo with fries and a drink?"
  - **Size up** — the next size of something just ordered.
  - **Add-on** — a paid extra the item doesn't have yet.
  - **Pair** — what guests most often order with it, learned from your own orders.
- **Crew handoff** — when something's off, your crew takes the lane, order attached.
  - Nova says "One moment, a team member will help you," and the crew sees the order so far.

## Operations

_Screens, live lanes, AI and team — all in the console._

- **Order screen** — your menu on a screen at the speaker. What guests order lights up.
  - Pair a screen with a one-time code from the console; it shows the car at its spot and the order as it's built.
  - Revoke a screen at any time and it disconnects at once.
- **Watch it live** — follow every lane's order as it happens.
  - Open any live visit read-only, from anywhere — as many people as you like.
- **Your choice of AI** — OpenAI, Grok or ElevenLabs for each step, set per restaurant.
  - **Hear** — speech to text · **Think** — the order · **Speak** — text to speech, in the voice you pick.
  - Keys are set from the console and stored sealed, never in code.
- **Team access** — choose which restaurants each person sees.
  - **Admin** runs the brand; **Support** helps the restaurants they're given.

## Platform

_Your brand, your data. Each brand runs its own isolated core._

- **Fully isolated** — own core, data and AI keys per brand.
  - One console with a single sign-in manages every brand: restaurants, menus, members and devices.
- **Local or cloud** — one binary or Docker, any server.
  - Builds for Linux, macOS and Windows, on Intel and ARM.
  - Needs only a Postgres database and S3-compatible file storage — no cloud lock-in.
- **Always online** — spare copies take over on any failure.
  - Run as many copies as you like; a health check takes a bad one out, and a deploy hands lanes over cleanly.
- **Browser tests** — try a store in a browser, no speaker needed.

---

## Contact

- Website — [novathru.github.io](https://novathru.github.io)
- GitHub — [github.com/novathru](https://github.com/novathru)
