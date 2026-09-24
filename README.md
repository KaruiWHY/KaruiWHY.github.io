# WU Haoyang
I am a first-year master in Tsinghua University, majoring in Electronic Information. I received my B.S. degree in Electronic Information School, Wuhan University in 2025.

## Local preview

Run `python3 -m http.server 8000`, then open `http://localhost:8000/`.

The homepage and blog share `home.css` and `home.js` for the site theme and navigation. Blog-specific cards and reading typography live in `blog.css`, with the existing Markdown/KaTeX renderer in `blog.html`. Motion respects `prefers-reduced-motion`. Homepage content remains readable with JavaScript disabled; the blog provides a link to its post index.

`theme.js` initializes the light/dark preference before styles load; `theme.css` contains shared palette overrides and the animated navigation toggle. The initial theme follows the system, and manual choices persist in local storage under `haoyang-theme` and synchronize across tabs. Clearing that key restores system-following behavior. Theme transitions are disabled when reduced motion is requested.
