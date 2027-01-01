"use client";
import { useCallback, useEffect, useState } from "react";
import { useFriend } from "../hooks/useFriend";

// status types
type Status = "loading" | "none" | "sent" | "received" | "friend" | "self";

// styles
const base = "shrink-0 rounded-md px-4 py-1.5 text-sm text-white disabled:opacity-50";

export default function FriendButton({ userId }: { userId: string }) {
  const [status, setStatus] = useState<Status>("loading");
  const { sendRequest, loading, error } = useFriend();

  const refresh = useCallback(async () => {
    try {
      // fetch the current status of friend request
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/friends/status/${userId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      // get the status from json
      const data = await res.json();

      // if the status is ok
      if (res.ok) {
        setStatus(data.status);
      }

    } catch { }
  }, [userId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // sent friend request
  const add = async () => {
    await sendRequest(userId);
    await refresh();
  };

  if (status === "loading" || status === "self") {
    return null;
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      {status === "none" && (
        <button type="button" className={`${base} bg-green-600`} disabled={loading} onClick={add}>
          Add
        </button>
      )}
      {(status === "sent" || status === "received") && (
        <button type="button" className={`${base} bg-zinc-700`} disabled>Pending</button>
      )}
      {status === "friend" && (
        <button type="button" className={`${base} bg-zinc-700`} disabled>Friend</button>
      )}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
