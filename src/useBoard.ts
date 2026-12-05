import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import {
  readAccount,
  STATUS_ORDER,
  type Reading,
  type RelayerStatus,
} from "./boardData";

export type BoardRow = {
  evm: string;
  data?: Reading;
  isError: boolean;
  status: RelayerStatus;
};

export function statusOfRow(data: Reading | undefined, isError: boolean): RelayerStatus {
  if (!data) return isError ? "error" : "loading";
  const w = data.window;
  if (!w) return "unreadable";
  if (!w.found) return "none";
  return w.live ? "live" : "expired";
}

/**
 * Live readings for every watched address. react-query caches by address, so
 * the hero, the radar and the table all share one fetch each (15 s refresh).
 */
export function useBoard(list: string[]) {
  const results = useQueries({
    queries: list.map((evm) => ({
      queryKey: ["board", evm],
      queryFn: () => readAccount(evm),
      refetchInterval: 15_000,
    })),
  });

  return useMemo(() => {
    const rows: BoardRow[] = list.map((evm, i) => ({
      evm,
      data: results[i].data,
      isError: results[i].isError,
      status: statusOfRow(results[i].data, results[i].isError),
    }));
    const count = (s: RelayerStatus) => rows.filter((r) => r.status === s).length;
    const live = count("live");
    const expired = count("expired");
    const none = count("none");
    const unreadable = count("unreadable") + count("error") + count("loading");
    const cannot = rows.filter(
      (r) => r.data?.window && !(r.data.window.found && r.data.window.live),
    ).length;
    const sorted = [...rows].sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
    // While nothing has arrived yet, the headline must not read "0" — that
    // would claim every relayer is fine before a single read lands.
    const loading = rows.length > 0 && rows.every((r) => r.status === "loading");
    return { rows, sorted, live, expired, none, unreadable, cannot, total: list.length, loading };
  }, [list, results]);
}

export type BoardData = ReturnType<typeof useBoard>;
