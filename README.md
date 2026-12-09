# novathru.github.io

The website of **Nova** — the AI voice agent for drive-thrus. Nova greets every car, takes the order the way guests talk, and sends it priced to your POS.

Live at <https://novathru.github.io>.

## Run locally

A static site — plain HTML, CSS and JavaScript, no build step.

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Structure

| Path                    | What                                                            |
| ----------------------- | --------------------------------------------------------------- |
| `index.html`            | The page                                                        |
| `404.html`              | Page not found                                                  |
| `assets/css/style.css`  | Styles                                                          |
| `assets/js/main.js`     | Scroll reveal, in-page links, the hero chat and the demo player |
| `assets/data/demo.json` | The demo visit — menu, script and the order after each turn     |
| `assets/audio/demo.mp3` | The demo visit's audio                                          |
| `assets/img/`           | Logo, mark and the menu's food drawings                         |

## Deploy

GitHub Pages serves the `main` branch from the root. Work happens on `dev`; merge into `main` to publish.

## Contact

<hello@novathru.com>
