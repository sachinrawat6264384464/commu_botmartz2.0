export function clarityPageView(path?: string, _extra?: any) {
  try {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("set", "page", path || window.location.pathname);
    }
  } catch {}
}

export function clarityTag(key: string, value: string) {
  try {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("set", key, value);
    }
  } catch {}
}

export function clarityEvent(name: string, _data?: any) {
  try {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("event", name);
    }
  } catch {}
}

export function clarityIdentify(
  userId: string,
  _sessionId?: string,
  _pageId?: string,
  friendlyName?: string
) {
  try {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("identify", userId, _sessionId, _pageId, friendlyName);
    }
  } catch {}
}
