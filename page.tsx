"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [matches, setMatches] = useState<any[]>([]);

  async function fetchScores() {
    try {
      const res = await fetch(
          "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard"
      );

      const data = await res.json();

      setMatches(data.events || []);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchScores();

    const interval = setInterval(fetchScores, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
      <main className="flex h-screen bg-black text-white overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-[40%] border-r border-zinc-800 h-full">
          <iframe
              src="https://example.chatango.com/"
              width="100%"
              height="100%"
              frameBorder={0}
              title="Chatango"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="w-[60%] overflow-auto p-6 bg-zinc-950">

          <h1 className="text-3xl font-bold mb-6">
            Live Football Scores
          </h1>

          <div className="space-y-4">

            {matches.length === 0 && (
                <div className="text-zinc-400">
                  Loading matches...
                </div>
            )}

            {matches.map((match: any) => {
              const comp = match.competitions?.[0];
              const teams = comp?.competitors || [];

              return (
                  <div
                      key={match.id}
                      className="bg-zinc-900 rounded-xl p-4 border border-zinc-800"
                  >

                    <div className="flex justify-between items-center">

                      <div className="text-lg font-semibold">
                        {teams[0]?.team?.displayName}
                      </div>

                      <div className="text-2xl font-bold">
                        {teams[0]?.score} - {teams[1]?.score}
                      </div>

                      <div className="text-lg font-semibold text-right">
                        {teams[1]?.team?.displayName}
                      </div>

                    </div>

                    <div className="mt-3 text-sm text-zinc-400">
                      {match.status?.type?.detail}
                    </div>

                  </div>
              );
            })}

          </div>

        </div>

      </main>
  );
}