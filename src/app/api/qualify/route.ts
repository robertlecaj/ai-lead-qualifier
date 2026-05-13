import { NextResponse } from "next/server";
import { tasks, auth } from "@trigger.dev/sdk";
import type { qualifyLeadTask } from "@/trigger/qualify-lead";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const handle = await tasks.trigger<typeof qualifyLeadTask>(
      "qualify-lead",
      body
    );

    const publicToken = await auth.createPublicToken({
      scopes: {
        read: {
          runs: [handle.id],
        },
      },
      expirationTime: "15m",
    });

    return NextResponse.json({
      runId: handle.id,
      publicAccessToken: publicToken,
    });
  } catch (error) {
    console.error("Failed to trigger qualify-lead task:", error);
    return NextResponse.json(
      { error: "Failed to start lead qualification" },
      { status: 500 }
    );
  }
}
