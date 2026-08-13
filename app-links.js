const appLinks = {
  tiktok: {
    ios: "snssdk1233://user/profile/7473560013002179606",
    androidPackage: "com.zhiliaoapp.musically",
  },
  youtube: {
    ios: "vnd.youtube://www.youtube.com/@eddyjunge",
    androidPackage: "com.google.android.youtube",
  },
  instagram: {
    ios: "instagram://user?username=eddyjnge",
    androidPackage: "com.instagram.android",
  },
  discord: {
    ios: "discord://-/invite/hP5zfZnakq",
    androidPackage: "com.discord",
  },
};

const userAgent = navigator.userAgent;
const isAndroid = /Android/i.test(userAgent);
const isIOS = /iPhone|iPad|iPod/i.test(userAgent);

const makeAndroidIntent = (fallbackUrl, packageName) => {
  const url = new URL(fallbackUrl);
  const intentPath = `${url.host}${url.pathname}${url.search}${url.hash}`;
  const fallback = encodeURIComponent(fallbackUrl);

  return `intent://${intentPath}#Intent;scheme=https;package=${packageName};S.browser_fallback_url=${fallback};end`;
};

const openIOSApp = (appUrl, fallbackUrl) => {
  let fallbackTimer;

  const cancelFallback = () => {
    window.clearTimeout(fallbackTimer);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelFallback();
  }, { once: true });
  window.addEventListener("pagehide", cancelFallback, { once: true });

  fallbackTimer = window.setTimeout(() => {
    window.location.href = fallbackUrl;
  }, 1600);

  window.location.href = appUrl;
};

document.querySelectorAll("[data-app-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const config = appLinks[link.dataset.appLink];
    if (!config || (!isAndroid && !isIOS)) return;

    event.preventDefault();
    const fallbackUrl = link.href;

    if (isAndroid) {
      window.location.href = makeAndroidIntent(
        fallbackUrl,
        config.androidPackage,
      );
      return;
    }

    openIOSApp(config.ios, fallbackUrl);
  });
});
