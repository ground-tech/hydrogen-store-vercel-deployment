import {Suspense, lazy} from "react";

const Marquee = lazy(() => import("react-fast-marquee"));

export default function AsSeenIn() {
  const logos = [
    "/images/marque1.avif",
    "/images/marque2.avif",
    "/images/marque3.avif",
    "/images/marque4.avif",
    "/images/marque5.avif",
  ];

  return (
    <section className="my-10">
      <div className="relative">
        <div className="max-w-screen-xl mx-auto flex items-center justify-center">
          <h2 className="text-xl font-ppbold">As Seen In</h2>
        </div>

        <div className="grid grid-cols-1 py-12">
          <Suspense fallback={<div>Loading…</div>}>
            <Marquee gradient={false} speed={50}>
              {logos.map((logo) => (
                <img
                  key={logo}
                  src={logo}
                  alt={`logo`}
                   className="m-auto flex aspect-3/2 max-w-[20rem] flex-col items-center justify-center gap-3"
                />
              ))}
            </Marquee>
          </Suspense>
        </div>
      </div>
    </section>
  );
}
