// /gallery/... is an alias of /g/...: the same galleries, served by the same handler.
// (A `/gallery/* /g/:splat 200` rewrite in public/_redirects never reached the
// function, because Pages rewrites only serve static assets; it served the homepage.)
export { onRequest } from '../g/[[path]]';
