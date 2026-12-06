import Link from "next/link";
import { getAllRecipients } from "@/data/recipients";
import { FloatingStars } from "@/components/DreamyBackdrop";

export default function WorkspacePage() {
  const recipients = getAllRecipients();

  return (
    <main className="watercolor-sky relative flex min-h-dvh w-full flex-col items-center justify-center px-6 py-16">
      <div className="paper-grain pointer-events-none fixed inset-0 z-0" />
      <FloatingStars />

      <div className="relative z-10 w-full max-w-lg text-center">
        <p className="font-editorial text-sm uppercase tracking-[0.22em] text-[#8A704D]">
          ✦ Digital Keepsake Workspace
        </p>
        <h1 className="mt-3 font-hand text-6xl text-[#59452B]">
          Because of You
        </h1>
        <p className="mt-3 font-editorial text-xl italic text-[#7A6345]">
          One website, personalized links for the people who made 2026 special.
        </p>

        <div className="mt-10 space-y-4 text-left">
          <Link
            href="/"
            className="group flex items-center justify-between rounded-xl border border-[#D6AF54]/40 bg-[#FFFDF5]/85 px-5 py-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <p className="font-hand text-3xl text-[#59452B]">Default Home</p>
              <p className="text-xs text-[#8A704D]">/ · Exact Screen 01</p>
            </div>
            <span className="torn-strip px-4 py-1.5 font-hand text-xl text-[#59452B] transition group-hover:scale-105">
              Open ♡
            </span>
          </Link>

          {recipients.map((person) => (
            <Link
              key={person.slug}
              href={`/to/${person.slug}`}
              className="group flex items-center justify-between rounded-xl border border-[#D6AF54]/40 bg-[#FFFDF5]/85 px-5 py-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <p className="font-hand text-3xl text-[#59452B]">
                  {person.name}
                </p>
                <p className="text-xs text-[#8A704D]">
                  /to/{person.slug} · {person.chapter3.polaroids.length} polaroids ·{" "}
                  {person.chapter4.notes.length} notes
                </p>
              </div>
              <span className="torn-strip px-4 py-1.5 font-hand text-xl text-[#59452B] transition group-hover:scale-105">
                Preview ♡
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#7A6345]">
          To add or customize a recipient, edit{" "}
          <code className="rounded bg-[#FFEDAC]/70 px-1.5 py-0.5 text-[#59452B]">
            src/data/recipients.ts
          </code>{" "}
          and drop their photos into{" "}
          <code className="rounded bg-[#FFEDAC]/70 px-1.5 py-0.5 text-[#59452B]">
            public/images/
          </code>
          .
        </p>
      </div>
    </main>
  );
}
