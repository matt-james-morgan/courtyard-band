import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export const pages = [{ path: "/" }];

/** The page's HTML. Used at build time only, by scripts/prerender.mjs. */
export const render = (path: string) =>
  renderToString(
    <StaticRouter location={encodeURI(path)}>
      <App />
    </StaticRouter>,
  );
