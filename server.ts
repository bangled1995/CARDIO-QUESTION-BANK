import 'dotenv/config';
import http from 'http';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.set('trust proxy', 1);

// Phase 6.5: Global security headers (iframe-compatible; omits X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

function resolveCliArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith('--')) {
    return process.argv[idx + 1];
  }
  const prefix = `${flag}=`;
  const eqArg = process.argv.find((a) => a.startsWith(prefix));
  return eqArg ? eqArg.slice(prefix.length) : undefined;
}

type CardiologyServerCoreModule = typeof import('./server.core.ts');

async function startServer() {
  const listenPort = Number(resolveCliArg('--port') || process.env.PORT) || PORT;
  const listenHost = resolveCliArg('--host') || process.env.HOST || '0.0.0.0';

  const httpServer = http.createServer(app);

  // Lazy-start loading heavy clinical API routes right after port binding so
  // production/dev startup binds port 3000 in milliseconds without blocking health checks.
  let coreModulePromise: Promise<CardiologyServerCoreModule> | null = null;
  const getCoreModule = (): Promise<CardiologyServerCoreModule> => {
    if (!coreModulePromise) {
      coreModulePromise = import('./server.core.ts');
      coreModulePromise.catch((err) => {
        console.error('Failed to initialize Cardiology Masterclass API routes:', err);
      });
    }
    return coreModulePromise;
  };

  const delegateToCore = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const core = await getCoreModule();
      core.cardiologyApiApp(req, res, next);
    } catch (err) {
      next(err);
    }
  };

  app.use((req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      void delegateToCore(req, res, next);
      return;
    }
    next();
  });

  // Ensure unmatched /api/* endpoints return JSON 404 rather than falling through to SPA HTML
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  let viteServerInstance: { close: () => Promise<void> } | null = null;

  if (process.env.NODE_ENV !== 'production') {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const viteServerPromise = import('vite').then((vite) =>
      vite.createServer({
        server: {
          middlewareMode: true,
          allowedHosts: true,
          hmr: disableHmr ? false : { server: httpServer },
          watch: disableHmr ? null : {},
        },
        appType: 'spa',
      })
    );

    viteServerPromise
      .then((viteServer) => {
        viteServerInstance = viteServer;
      })
      .catch((err) => {
        console.error('Failed to initialize Vite dev middleware:', err);
      });

    app.use(async (req, res, next) => {
      try {
        const viteServer = await viteServerPromise;
        viteServer.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) {
      console.warn(
        `Warning: ${indexHtmlPath} not found. Run "npm run build" before starting in production mode.`
      );
    }
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(503).send('Production build assets missing. Run "npm run build" first.');
        return;
      }
      res.sendFile(indexHtmlPath);
    });
  }

  httpServer.listen(listenPort, listenHost, () => {
    console.log(`Cardiology Masterclass server listening on http://${listenHost}:${listenPort}`);
    // Pre-warm clinical API routes immediately after the port is open and accepting traffic
    setImmediate(() => {
      void getCoreModule();
    });
  });

  const handleShutdown = async (signal: string) => {
    try {
      if (coreModulePromise) {
        const core = await Promise.race([
          coreModulePromise,
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 200)),
        ]);
        core?.stopCardiologyBackgroundJobs();
      }
    } catch {
      // Ignore shutdown errors if core did not finish loading
    }
    if (viteServerInstance) {
      try {
        await viteServerInstance.close();
      } catch {
        // Ignore Vite close errors during shutdown
      }
    }
    httpServer.close(() => {
      console.log(`Cardiology Masterclass server closed on ${signal}.`);
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 5000).unref();
  };

  process.on('SIGTERM', () => {
    void handleShutdown('SIGTERM');
  });
  process.on('SIGINT', () => {
    void handleShutdown('SIGINT');
  });
}

startServer();
