import { ui, defaultLang, routes, type Lang } from "./ui";

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    // Handle root path
    if (path === "/" || path === "") return `/${targetLang}/`;

    // Remove leading slash and language prefix
    const segments = path.split("/").filter(Boolean);
    if (segments[0] in ui) {
      segments.shift();
    }

    // Find the route key for this path segment
    const pathSegment = segments[0];
    if (!pathSegment) return `/${targetLang}/`;

    // Look up current lang's route to find the key
    const currentRoutes = routes[lang];
    const targetRoutes = routes[targetLang];

    let routeKey: string | undefined;
    for (const [key, value] of Object.entries(currentRoutes)) {
      if (value === pathSegment) {
        routeKey = key;
        break;
      }
    }

    // Also check target lang routes (in case path is already in target lang)
    if (!routeKey) {
      for (const [key, value] of Object.entries(targetRoutes)) {
        if (value === pathSegment) {
          routeKey = key;
          break;
        }
      }
    }

    if (routeKey && targetRoutes[routeKey]) {
      segments[0] = targetRoutes[routeKey];
    }

    return `/${targetLang}/${segments.join("/")}`;
  };
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === "pt" ? "en" : "pt";
}
