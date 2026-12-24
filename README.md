# alibugra.com.tr

My personal website: a short introduction, work and education, and ways to reach me.

**Live:** [alibugra.com.tr](https://alibugra.com.tr)

## About the site

- Plain HTML, CSS and JavaScript, with no framework, build step or third-party requests
- English and Turkish, switchable from the header and remembered between visits
- An animated WebGL background that stays still when the visitor prefers reduced motion
- Responsive from small phones to wide screens

## Structure

```
index.html                 Page content (English)
404.html                   Shown for addresses that do not exist
favicon.svg                Site icon
favicon.ico, favicon.png   The same icon for search engines and older browsers
apple-touch-icon.png       The same icon for the iPhone home screen
assets/css/style.css       Styles
assets/js/background.js    Animated background
assets/js/language.js      Turkish translation and language switch
assets/images/             Preview image shown when the link is shared
assets/fonts/              Hanken Grotesk, subset to the characters used
robots.txt, sitemap.xml    Help search engines find the site
CNAME                      Custom domain for GitHub Pages
```

## Running locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

GitHub Pages serves the `main` branch, so every push to `main` goes live.

## License

The code is released under the [MIT License](LICENSE). Hanken Grotesk is licensed under the [SIL Open Font License 1.1](assets/fonts/OFL.txt).
