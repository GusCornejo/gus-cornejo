import Image from "next/image";

const DUOLINGO_STATS_URL =
  "https://duolingo-stats-card.vercel.app/api?username=guscorn";

export default function DuoCard() {
  return (
    <Image
      className="flex flex-col justify-center items-center"
      src={DUOLINGO_STATS_URL}
      alt="Duolingo Stats"
      width={400}
      height={200}
      unoptimized
    />
  );
}
