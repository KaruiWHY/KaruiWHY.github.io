# Repository Guidelines

## Project Structure & Module Organization

This repository is a static GitHub Pages site for a personal academic homepage.

- `index.html` is the main homepage.
- `blog.html` loads blog metadata and Markdown posts in the browser.
- `styles.css` contains the full site theme, responsive layout, typography, and component styling.
- `posts/` stores blog content. Markdown files live beside `posts/posts.json`, which controls post metadata and display order.
- `images/` stores logos and profile/contact assets used by the pages.
- `README.md`, `BLOG_INSTRUCTIONS.md`, and `CLAUDE.md` document project context and blog workflow.

## Build, Test, and Development Commands

There is no package manager or build step. Use a local static server so browser `fetch()` calls can read `posts/posts.json` and Markdown files:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
http://localhost:8000/blog.html
```

Deployment is handled by GitHub Pages after pushing to the main branch:

```bash
git status
git add -A
git commit -m "Update homepage content"
git push
```

## Coding Style & Naming Conventions

Use 4-space indentation in HTML and 2-space indentation in CSS and JSON, matching existing files. Prefer semantic HTML sections, descriptive class names, and relative paths such as `images/logo.png` or `posts/first-note.md`. Keep CSS variables in `:root` for colors, spacing, and fonts, and reuse the current Google-inspired Material theme instead of introducing one-off values.

Blog post IDs and filenames should use lowercase kebab-case, for example `my-first-post` and `posts/my-first-post.md`.

## Testing Guidelines

No automated test framework is configured. Before committing, run the local server and manually check:

- `index.html` renders correctly at desktop and mobile widths.
- `blog.html` loads without console errors.
- Hash links such as `blog.html#post/first-note` open the correct detail view.
- Each new post listed in `posts/posts.json` has a valid `mdPath`.
- Markdown, code blocks, and KaTeX math render as expected.

Validate `posts/posts.json` syntax before pushing, for example:

```bash
python -m json.tool posts/posts.json
```

## Commit & Pull Request Guidelines

Recent commits use short imperative or descriptive messages, sometimes in Chinese, such as `add new info` or `更新了页面信息`. Keep commits focused and mention the changed area when useful, for example `Add blog post: moe-notes`.

Pull requests should include a concise summary, affected pages or posts, screenshots for visual changes, and any manual checks performed. Link related issues when applicable.

## Security & Configuration Tips

Do not commit private contact details, unpublished documents, or large generated assets. External libraries are loaded from CDNs in HTML; update versions deliberately and verify the site still works over GitHub Pages.
