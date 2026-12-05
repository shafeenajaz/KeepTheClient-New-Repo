import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import type {IncomingMessage, ServerResponse} from 'http';
import path from 'path';
import {defineConfig} from 'vite';

const LINK_DISCOVERY_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", </openapi.json>; rel="service-desc"; type="application/openapi+json", </llms.txt>; rel="service-doc"; type="text/markdown", </sitemap.xml>; rel="describedby"; type="application/xml"';

function getAcceptQuality(acceptHeader: string, targetType: string): number | null {
  for (const part of acceptHeader.split(',')) {
    const [mediaRange, ...params] = part.trim().toLowerCase().split(';');
    if (mediaRange?.trim() !== targetType) continue;
    let q = 1;
    for (const param of params) {
      const [key, val] = param.trim().split('=');
      if (key === 'q' && val !== undefined) {
        const parsed = Number.parseFloat(val);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    return q;
  }
  return null;
}

function prefersMarkdown(acceptHeader?: string): boolean {
  if (!acceptHeader) return false;
  const mdQ = getAcceptQuality(acceptHeader, 'text/markdown');
  if (mdQ === null || mdQ <= 0) return false;
  const htmlQ = getAcceptQuality(acceptHeader, 'text/html');
  return htmlQ === null || mdQ >= htmlQ;
}

function createDiscoveryMiddleware(wellKnownPath: string, markdownPath: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const pathname = req.url?.split('?')[0];
    if (pathname === '/' || pathname === '/index.html') {
      res.setHeader('Link', LINK_DISCOVERY_HEADER);
      res.setHeader('Vary', 'Origin, Accept');
      if (prefersMarkdown(req.headers.accept) && fs.existsSync(markdownPath)) {
        const markdown = fs.readFileSync(markdownPath, 'utf-8');
        const approxTokens = Math.max(1, Math.ceil(markdown.length / 4));
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        res.setHeader('x-markdown-tokens', String(approxTokens));
        res.end(markdown);
        return;
      }
    } else if (
      pathname === '/.well-known/api-catalog' &&
      fs.existsSync(wellKnownPath)
    ) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/linkset+json');
      res.end(fs.readFileSync(wellKnownPath, 'utf-8'));
      return;
    } else if (pathname === '/llms.txt' && fs.existsSync(markdownPath)) {
      const markdown = fs.readFileSync(markdownPath, 'utf-8');
      const approxTokens = Math.max(1, Math.ceil(markdown.length / 4));
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      res.setHeader('x-markdown-tokens', String(approxTokens));
      res.end(markdown);
      return;
    }
    next();
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'agent-discovery-headers',
        configureServer(server) {
          const publicWellKnown = path.resolve(
            __dirname,
            'public/.well-known/api-catalog',
          );
          const publicMarkdown = path.resolve(__dirname, 'public/llms.txt');
          server.middlewares.use(createDiscoveryMiddleware(publicWellKnown, publicMarkdown));
        },
        configurePreviewServer(server) {
          const distWellKnown = path.resolve(
            __dirname,
            'dist/.well-known/api-catalog',
          );
          const distMarkdown = path.resolve(__dirname, 'dist/llms.txt');
          server.middlewares.use(createDiscoveryMiddleware(distWellKnown, distMarkdown));
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
