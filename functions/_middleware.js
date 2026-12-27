// Send everyone to https://onemarketworks.com. Preview links (/p/...) on the old
// pages.dev address keep working, because outreach messages already point there.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const host = url.hostname;
  const isOld = host === "onemarketworks-site.pages.dev";
  const isWww = host === "www.onemarketworks.com";
  if ((isOld && !url.pathname.startsWith("/p/")) || isWww) {
    return Response.redirect("https://onemarketworks.com" + url.pathname + url.search, 301);
  }
  return next();
}
