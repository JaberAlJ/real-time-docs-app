"use client";

import { ReactNode } from "react";
import { useParams } from "next/navigation";

import {
    LiveblocksProvider,
    RoomProvider,
    ClientSideSuspense,
} from "@liveblocks/react/suspense";

export function Room({ children }: { children: ReactNode }) {
    const params = useParams();
    return (
        <LiveblocksProvider publicApiKey={"pk_dev_9KkFrA20xsUXVILUj-mHxjNL7s0pmy65xseSwCu5Rj4hHqmcVwv0GCmi6SPG7EP3"}>
            <RoomProvider id={params.documentId as string}>
                <ClientSideSuspense fallback={<div>Loading…</div>}>
                    {children}
                </ClientSideSuspense>
            </RoomProvider>
        </LiveblocksProvider>
    );
}