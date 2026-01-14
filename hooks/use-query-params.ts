"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useQueryParams() {
  const path = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const searchParams = Object.fromEntries(params);

  const getQueryString = (
    kv?: Record<string, string>,
    opts?: {
      ignore?: string[];
    }
  ) => {
    const newParams = new URLSearchParams(params);
    if (kv) {
      Object.entries(kv).forEach(([k, v]) => newParams.set(k, v));
    }
    if (opts?.ignore) {
      opts.ignore.forEach((k) => newParams.delete(k));
    }
    const queryString = newParams.toString();
    return queryString.length > 0 ? `?${queryString}` : "";
  };

  const query = ({
    set,
    del,
    replace,
    getNewPath,
    arrayDelimiter = ",",
  }: {
    set?: Record<string, string | string[]>;
    del?: string | string[];
    replace?: boolean;
    getNewPath?: boolean;
    arrayDelimiter?: string;
  }) => {
    const newParams = new URLSearchParams(params);
    if (set) {
      Object.entries(set).forEach(([k, v]) => {
        if (k === "q") {
          Array.from(newParams.keys()).forEach((key) => {
            newParams.delete(key);
          });
        }

        newParams.set(k, Array.isArray(v) ? v.join(arrayDelimiter) : v);
      });
    }
    if (del) {
      if (Array.isArray(del)) {
        del.forEach((k) => newParams.delete(k));
      } else {
        newParams.delete(del);
      }
    }
    const queryString = newParams.toString();

    const newPath = `${path}${queryString.length > 0 ? `?${queryString}` : ""}`;

    if (getNewPath) return newPath;

    if (replace) {
      router.replace(newPath, { scroll: false });
    } else {
      router.push(newPath);
    }
  };

  return {
    path,
    router,
    searchParams,
    query,
    getQueryString,
  };
}
