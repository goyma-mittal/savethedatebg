import roses from "@/assets/roses-corner.png";
import { Countdown } from "@/components/Countdown";

const Ornament = () => (
  <div className="flex items-center justify-center gap-3 my-2 animate-fade-in" aria-hidden>
    <span className="divider-line w-12 sm:w-20" />
    <svg width="14" height="14" viewBox="0 0 24 24" className="text-[hsl(var(--blush-deep))]" fill="currentColor">
      <path d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5z" opacity=".7"/>
    </svg>
    <span className="divider-line w-12 sm:w-20" />
  </div>
);

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden paper-texture">
      {/* SEO H1 (visually hidden but semantic) */}
      <h1 className="sr-only">Bhave & Goyma — Save the Date, July 2026, Ludhiana</h1>

      {/* Floral corner — top left */}
      <img
        src={roses}
        alt=""
        aria-hidden
        width={1024}
        height={1024}
        className="pointer-events-none select-none absolute -top-16 -left-16 sm:-top-20 sm:-left-20 w-56 sm:w-80 md:w-[26rem] opacity-90 animate-float-slow"
      />
      {/* Floral corner — bottom right (mirrored) */}
      <img
        src={roses}
        alt=""
        aria-hidden
        loading="lazy"
        width={1024}
        height={1024}
        className="pointer-events-none select-none absolute -bottom-16 -right-16 sm:-bottom-20 sm:-right-20 w-56 sm:w-80 md:w-[26rem] opacity-90 rotate-180 animate-float-slower"
      />

      {/* Centered invitation */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center">

          <p className="text-[10px] sm:text-xs tracking-widest-xl uppercase text-muted-foreground animate-fade-in">
            Together with their families
          </p>

          <Ornament />

          <div className="animate-fade-in-up flex flex-col items-center gap-1 sm:gap-2 my-2">
            <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-[hsl(var(--script-brown))] leading-[0.9]">
              Bhave
            </h2>
            <span className="font-script text-3xl sm:text-4xl text-[hsl(var(--blush-deep))] -my-2">&amp;</span>
            <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-[hsl(var(--script-brown))] leading-[0.9]">
              Goyma
            </h2>
          </div>

          <Ornament />

          <p className="text-xs sm:text-sm tracking-[0.45em] uppercase text-primary/80 animate-fade-in">
            Save the Date
          </p>

          {/* Date */}
          <div className="my-8 sm:my-10 animate-fade-in-up">
            <div className="flex items-baseline justify-center gap-3 sm:gap-5">
              <span className="font-display text-5xl sm:text-6xl md:text-7xl text-primary leading-none">
                2<sup className="font-serif-elegant italic text-xl sm:text-2xl md:text-3xl text-[hsl(var(--blush-deep))] ml-0.5 relative -top-5 sm:-top-7 font-light">nd</sup>
              </span>
              <span className="font-script text-4xl sm:text-5xl md:text-6xl text-[hsl(var(--blush-deep))] leading-none translate-y-1">&amp;</span>
              <span className="font-display text-5xl sm:text-6xl md:text-7xl text-primary leading-none">
                3<sup className="font-serif-elegant italic text-xl sm:text-2xl md:text-3xl text-[hsl(var(--blush-deep))] ml-0.5 relative -top-5 sm:-top-7 font-light">rd</sup>
              </span>
            </div>
            <p className="mt-4 text-xs sm:text-sm tracking-[0.5em] uppercase text-muted-foreground">
              July 2026
            </p>
          </div>

          {/* Location */}
          <div className="animate-fade-in flex flex-col items-center">
            <h3 className="font-script text-5xl sm:text-6xl text-[hsl(var(--script-brown))] leading-none">
              Ludhiana
            </h3>
            <p className="mt-3 text-[10px] sm:text-xs tracking-[0.4em] uppercase text-muted-foreground">
              Punjab, India
            </p>
          </div>

          <Ornament />

          {/* Countdown */}
          <div className="mt-2 mb-2 flex flex-col items-center animate-fade-in">
            <p className="font-serif-elegant italic text-base sm:text-lg text-muted-foreground mb-5">
              counting the moments
            </p>
            <Countdown />
          </div>

          <Ornament />

          {/* Footer notes */}
          <div className="mt-4 flex flex-col items-center gap-1 animate-fade-in">
            <p className="font-serif-elegant italic text-sm sm:text-base text-foreground/80">
              Formal invitation to follow
            </p>
            <p className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-muted-foreground">
              Kindly hold the date
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
