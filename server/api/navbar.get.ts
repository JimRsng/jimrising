export default defineCachedEventHandler(async (event) => {
  const { app = "main" }: { app?: NavbarApp } = getQuery(event);

  return getNavbar(app);
}, {
  swr: false,
  maxAge: 86400, // 1 day
  group: "api",
  name: "navbar",
  getKey: event => getQuery(event).app?.toString() || "main",
  shouldBypassCache: () => !!import.meta.dev
});
