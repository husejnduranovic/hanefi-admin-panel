type Options = {
  method?: string;
  headers?: Record<string, string>;
  body?: BodyInit | null;
  signal?: AbortSignal;
  params?: Record<string, string | number | boolean | undefined | null>;
  baseUrl?: string; // optional override
};

// accept both names; fallback to localhost
const BASE =
  import.meta.env.VITE_API_BASE_URL ??
  import.meta.env.VITE_API_URL ??
  "http://localhost:3000";

function authHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function buildUrl(path: string, params?: Options["params"], base = BASE) {
  const u = new URL(path.startsWith("http") ? path : `${base}${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        u.searchParams.set(k, String(v));
      }
    });
  }
  return u.toString();
}

async function core<T>(path: string, opts: Options = {}): Promise<T> {
  const url = buildUrl(path, opts.params, opts.baseUrl);
  const res = await fetch(url, {
    method: opts.method ?? "GET",
    body: opts.body ?? null,
    signal: opts.signal,
    headers: {
      Accept: "application/json",
      ...authHeader(),
      ...(opts.headers ?? {}),
    },
  });

  // robust parse: JSON if moguće, inače plain text (ili null za 204)
  const raw = await res.text();
  let data: any = null;
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = raw; // npr. plain text poruka
    }
  }

  if (!res.ok) {
    const msg =
      (data && (data.message || data.error || data.title)) ||
      (typeof data === "string" ? data : `${res.status} ${res.statusText}`);
    throw new Error(msg);
  }

  return data as T;
}

export const http = {
  get<T>(path: string, opts: Omit<Options, "method" | "body"> = {}) {
    return core<T>(path, { ...opts, method: "GET" });
  },

  postJson<T>(
    path: string,
    json: unknown,
    opts: Omit<Options, "method" | "body"> = {}
  ) {
    return core<T>(path, {
      ...opts,
      method: "POST",
      body: JSON.stringify(json),
      headers: { "Content-Type": "application/json", ...(opts.headers ?? {}) },
    });
  },

  postForm<T>(
    path: string,
    form: FormData,
    opts: Omit<Options, "method" | "body"> = {}
  ) {
    // NE postavljati Content-Type (browser dodaje boundary)
    // NE skupljati token ovdje — core već dodaje authHeader()
    return core<T>(path, { ...opts, method: "POST", body: form });
  },

  patchJson<T>(
    path: string,
    json: unknown,
    opts: Omit<Options, "method" | "body"> = {}
  ) {
    return core<T>(path, {
      ...opts,
      method: "PATCH",
      body: JSON.stringify(json),
      headers: { "Content-Type": "application/json", ...(opts.headers ?? {}) },
    });
  },

  patchForm<T>(
    path: string,
    form: FormData,
    opts: Omit<Options, "method" | "body"> = {}
  ) {
    return core<T>(path, { ...opts, method: "PATCH", body: form });
  },

  del<T>(path: string, opts: Omit<Options, "method" | "body"> = {}) {
    return core<T>(path, { ...opts, method: "DELETE" });
  },

  // optional timeout helper (ostao tvoj)
  withTimeout(signal: AbortSignal | undefined, ms: number) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    const composite = new AbortController();

    if (signal) {
      signal.addEventListener("abort", () => composite.abort(), { once: true });
    }
    controller.signal.addEventListener("abort", () => composite.abort(), {
      once: true,
    });

    return {
      signal: composite.signal,
      clear: () => clearTimeout(timer),
    };
    // (ako želiš stvarno spajati signale, možeš i samo vratiti controller.signal
    // i spojiti vanjski signal na controller.abort(), ali ovo ti već radi posao)
  },
};
