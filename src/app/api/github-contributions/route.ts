import { NextResponse } from "next/server";
import {
  buildFallbackContributionWeeks,
  PROFILE,
  type ContributionDay,
} from "@/data/portfolio";

interface GithubContributionsPayload {
  total: number;
  weeks: ContributionDay[][];
  months: { label: string; colIndex: number }[];
  source: "live" | "snapshot";
}

/**
 * Parses GitHub's public contribution calendar HTML when reachable,
 * falling back cleanly to the verified 942-contribution snapshot if offline or rate-limited.
 */
export async function GET() {
  try {
    const response = await fetch(
      `https://github.com/users/${PROFILE.githubHandle}/contributions`,
      {
        headers: { "User-Agent": "priyam-jaiswal-portfolio" },
        next: { revalidate: 3600 },
      }
    );

    if (response.ok) {
      const html = await response.text();
      const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
      const cellMatches = [
        ...html.matchAll(
          /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g
        ),
      ];

      if (totalMatch && cellMatches.length >= 350) {
        const total = Number(totalMatch[1].replace(/,/g, ""));
        const days: ContributionDay[] = cellMatches
          .map((m) => {
            const level = Number(m[2]) as 0 | 1 | 2 | 3 | 4;
            return {
              date: m[1],
              count: level === 0 ? 0 : level * 2,
              level,
            };
          })
          .sort((a, b) => a.date.localeCompare(b.date));

        const weeks: ContributionDay[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          weeks.push(days.slice(i, i + 7));
        }

        const monthLabels = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        const months: { label: string; colIndex: number }[] = [];
        let lastMonth = -1;
        weeks.forEach((week, colIndex) => {
          const first = week[0];
          if (!first) return;
          const m = new Date(first.date).getUTCMonth();
          if (m !== lastMonth) {
            months.push({ label: monthLabels[m], colIndex });
            lastMonth = m;
          }
        });

        const payload: GithubContributionsPayload = {
          total,
          weeks,
          months,
          source: "live",
        };
        return NextResponse.json(payload);
      }
    }
  } catch {
    // Fall back gracefully when offline or in restricted environments
  }

  const fallback = buildFallbackContributionWeeks();
  const payload: GithubContributionsPayload = {
    ...fallback,
    source: "snapshot",
  };
  return NextResponse.json(payload);
}
