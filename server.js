import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.get('/', async (_req, res) => {
  try {
    const readmePath = path.join(__dirname, 'README.md');
    const rawReadme = await fs.readFile(readmePath, 'utf-8');
    const renderedHtml = await marked.parse(rawReadme);

    const title = 'shubhamjadhao433-coder';
    const description =
      'GitHub profile README viewer for shubhamjadhao433-coder/shubhamjadhao433-coder';

    res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <style>
      :root {
        color-scheme: dark;
      }
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        background: #0d1117;
        color: #e6edf3;
        line-height: 1.6;
      }
      a {
        color: #58a6ff;
        text-decoration: none;
      }
      a:hover {
        text-decoration: underline;
      }
      .container {
        max-width: 920px;
        margin: 32px auto;
        padding: 0 20px;
      }
      .card {
        background: #0d1117;
        border: 1px solid #30363d;
        border-radius: 6px;
        overflow: hidden;
      }
      .card-header {
        padding: 12px 20px;
        background: #161b22;
        border-bottom: 1px solid #30363d;
        font-size: 14px;
        font-weight: 600;
        color: #8b949e;
      }
      .card-body {
        padding: 28px 32px;
      }
      .card-body h1, .card-body h2, .card-body h3 {
        margin-top: 24px;
        padding-bottom: 8px;
        border-bottom: 1px solid #21262d;
      }
      .card-body table {
        width: 100%;
        border-collapse: collapse;
        margin: 16px 0;
        display: block;
        overflow-x: auto;
      }
      .card-body th, .card-body td {
        border: 1px solid #30363d;
        padding: 10px 12px;
        vertical-align: top;
      }
      .card-body th {
        background: #161b22;
      }
      .card-body code {
        background: rgba(110, 118, 129, 0.25);
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 85%;
      }
      .card-body blockquote {
        margin: 16px 0;
        padding: 4px 16px;
        border-left: 4px solid #30363d;
        color: #8b949e;
      }
      .card-body img {
        max-width: 100%;
        height: auto;
      }
      .card-body hr {
        border: 0;
        border-top: 1px solid #21262d;
        margin: 24px 0;
      }
      .card-body details {
        margin-top: 16px;
        padding: 10px 14px;
        border: 1px solid #30363d;
        border-radius: 6px;
        background: #161b22;
      }
      .card-body summary {
        cursor: pointer;
        font-weight: 600;
      }
    </style>
  </head>
  <body>
    <main class="container">
      <article class="card">
        <header class="card-header">shubhamjadhao433-coder / README.md</header>
        <div class="card-body">
          ${renderedHtml}
        </div>
      </article>
    </main>
  </body>
</html>`);
  } catch (error) {
    res.status(500).type('text/plain').send(`Failed to load README.md: ${error.message}`);
  }
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
