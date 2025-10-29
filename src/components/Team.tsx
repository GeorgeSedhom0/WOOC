import { useMemo } from "react";

import george1 from "../assets/george_1.jpeg";
import george2 from "../assets/george_2.jpeg";
import george3 from "../assets/george_3.jpeg";
import george4 from "../assets/george_4.jpeg";
import george5 from "../assets/george_5.jpeg";
import george6 from "../assets/george_6.jpeg";
import george7 from "../assets/george_7.jpeg";

const portraits = [
  george1,
  george2,
  george3,
  george4,
  george5,
  george6,
  george7,
];

const leadershipSeats = [
  {
    title: "Chief Executive Officer",
    name: "George Sedhom",
    blurb:
      "Steers every engagement from the first brainstorm to the final delivery with unshakeable conviction.",
  },
  {
    title: "Chief Technology Officer",
    name: "George Sedhom",
    blurb:
      "Architects the platform, ships the features, and still finds time to refactor for fun.",
  },
  {
    title: "Chief Operations Officer",
    name: "George Sedhom",
    blurb:
      "Keeps projects humming, clients delighted, and espresso machines calibrated to perfection.",
  },
];

const selectUniquePortraits = (count: number) => {
  const pool = [...portraits];
  const chosen: string[] = [];

  for (let i = 0; i < count; i += 1) {
    if (pool.length === 0) break;
    const index = Math.floor(Math.random() * pool.length);
    chosen.push(pool[index]);
    pool.splice(index, 1);
  }

  return chosen;
};

export default function Team() {
  const photos = useMemo(
    () => selectUniquePortraits(leadershipSeats.length),
    []
  );

  return (
    <section id="team" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Leadership Team
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-600 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            Every initiative receives personal attention from strategy through
            delivery.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {leadershipSeats.map((seat, index) => {
            const photo = photos[index] ?? portraits[index % portraits.length];

            return (
              <div
                key={seat.title}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-800"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={photo}
                    alt={`${seat.title} portrait`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm uppercase tracking-wide text-blue-600 dark:text-blue-300 mb-2">
                    {seat.title}
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                    {seat.name}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    {seat.blurb}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
