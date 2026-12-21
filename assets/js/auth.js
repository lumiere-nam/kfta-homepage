// No authentication or VOD entitlement is issued in this static site.
if (/\/(login|signup|player|mypage)(\.html)?\/?$/.test(location.pathname)) {
    document.documentElement.hidden = true;
    location.replace(new URL('service.html', location.href).href);
}
