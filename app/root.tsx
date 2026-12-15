import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Solo modo claro: los colores de app/app.css son fijos. */}
        <meta name="color-scheme" content="light" />
        <link
          rel="icon"
          href={`${import.meta.env.BASE_URL}favicon.svg`}
          type="image/svg+xml"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  return (
    <main className="band">
      <div className="wrap">
        <h1>Algo salió mal</h1>
        <p className="mute">
          Recarga la página. Si el problema sigue, vuelve al inicio.
        </p>
      </div>
    </main>
  );
}
