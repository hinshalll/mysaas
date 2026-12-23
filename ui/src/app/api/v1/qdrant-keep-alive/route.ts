import { NextResponse } from 'next/server';

// Keeps the free AstroSuite Qdrant Cloud cluster awake.
// UptimeRobot opens this page on a schedule. Each visit sends one small
// read-only request to Qdrant (it lists the collections), which resets
// Qdrant's inactivity timer.
//
// Settings it reads from Vercel (Project > Settings > Environment Variables):
//   QDRANT_URL      the cluster address, for example https://xxxx.cloud.qdrant.io:6333
//   QDRANT_API_KEY  the cluster API key (never put the real key in this file)
//
// If you rotate the API key later, only change QDRANT_API_KEY in Vercel and redeploy.

export const maxDuration = 10; // Vercel Hobby tier limit

export async function GET() {
  const qdrantUrl = (process.env.QDRANT_URL || '').trim().replace(/\/+$/, '');
  const apiKey = (process.env.QDRANT_API_KEY || '').trim();

  if (!qdrantUrl || !apiKey) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'QDRANT_URL or QDRANT_API_KEY is missing in the Vercel settings.',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(`${qdrantUrl}/collections`, {
      method: 'GET',
      headers: { 'api-key': apiKey },
      signal: AbortSignal.timeout(8000), // stay inside the 10 second limit
      cache: 'no-store',
    });

    // 200 means the cluster answered and the key works.
    // 401 or 403 means the cluster is awake but the key is wrong or was rotated.
    // Anything else (or a timeout) usually means the cluster is suspended or down.
    let hint = 'Cluster is awake.';
    if (res.status === 401 || res.status === 403) {
      hint = 'Cluster answered but the API key was refused. Update QDRANT_API_KEY in Vercel.';
    } else if (!res.ok) {
      hint = 'Cluster did not answer normally. It may be suspended. Check Qdrant Cloud.';
    }

    return NextResponse.json(
      {
        status: res.ok ? 'success' : 'failure',
        qdrantStatus: res.status,
        hint,
        timestamp: new Date().toISOString(),
      },
      // Return 502 on any problem so UptimeRobot emails an alert.
      { status: res.ok ? 200 : 502 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        status: 'failure',
        hint: 'Could not reach Qdrant (timeout or network error). It may be suspended.',
        error: err?.message || 'Timeout/Network error',
        timestamp: new Date().toISOString(),
      },
      { status: 502 }
    );
  }
}
