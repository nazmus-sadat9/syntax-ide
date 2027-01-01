"use client";
import { useEffect, useState } from "react";
import { useFriend } from "../hooks/useFriend";

// friend request type
type Request = { id: string; username: string; bio?: string };

function RequestItem({ user, onDone }: { user: Request; onDone: (id: string) => void }) {
  const { acceptRequest, rejectRequest, loading, error } = useFriend();

  const run = async (action: (id: string) => Promise<unknown>) => {
    if (await action(user.id)) {
      onDone(user.id);
    }
  };

  return (
    <li className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{user.username}</p>
        {user.bio && <p className="text-xs text-zinc-400 truncate">{user.bio}</p>}
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>

      {/* accept button */}
      <button
        type="button"
        disabled={loading}
        onClick={() => run(acceptRequest)}
        className="shrink-0 text-xs px-3 py-1.5 rounded-md bg-green-600 text-white disabled:opacity-50"
      >
        Accept
      </button>

      {/* reject button */}
      <button
        type="button"
        disabled={loading}
        onClick={() => run(rejectRequest)}
        className="shrink-0 text-xs px-3 py-1.5 rounded-md bg-zinc-700 text-white disabled:opacity-50"
      >
        Reject
      </button>
    </li>
  );
}

export default function FriendRequests() {
  const [requests, setRequests] = useState<Request[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        // fetch the friend requests list
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/friends/requests`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        // get the Friend requests list from response
        const data = await res.json();

        if (res.ok) {
          setRequests(data.requests);
        }
      } catch { }
    };
    load();
  }, []);

  // after accept or reject it remove from list
  const remove = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="flex flex-col gap-2 pt-4 border-t border-zinc-800">
      <h2 className="text-sm font-semibold text-white">Friend requests</h2>
      {requests.length === 0 ? (
        <p className="text-xs text-zinc-500">No requests</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {requests.map((r) => (
            <RequestItem key={r.id} user={r} onDone={remove} />
          ))}
        </ul>
      )}
    </div>
  );
}
