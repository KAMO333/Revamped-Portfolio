export const About = () => {
  return (
    <section
      id="about"
      className="py-12 md:py-16 bg-white dark:bg-[#030712] px-6 lg:px-24"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <h2 className="text-slate-900 dark:text-white font-black text-2xl md:text-3xl uppercase tracking-tighter">
              About
            </h2>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-sky-500/50 to-transparent" />
        </div>

        {/* Narrative Block */}
        {/* Narrative Block */}
        <div className="space-y-6 max-w-3xl mx-auto text-left">
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light text-pretty">
            I’m a Full Stack Developer specialising in{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              React, Node.js, TypeScript, Next.js
            </strong>
            , and{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              PostgreSQL
            </strong>
            , with expertise in{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Redis, Docker, CI/CD pipelines (GitHub Actions), Jest
            </strong>
            , and{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Vitest
            </strong>
            .
          </p>

          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light text-pretty">
            I take full ownership of the end-to-end pipeline, from architecting
            secure RESTful APIs with{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Express.js
            </strong>{" "}
            and managing relational data with{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Prisma ORM
            </strong>
            , to containerising and automating deployments. On the data layer, I
            also bring experience with{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Supabase
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              MongoDB/Mongoose
            </strong>
            .
          </p>

          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light text-pretty">
            On the client side, I use{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Redux, JavaScript
            </strong>
            , and{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Tailwind CSS
            </strong>{" "}
            to build responsive, component-driven interfaces focused on
            performance and usability.
          </p>

          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light text-pretty">
            To maintain high engineering standards, I enforce unit, integration,
            and end-to-end testing protocols that keep production releases
            reliable.
          </p>

          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light text-pretty">
            Currently expanding my cloud architecture capabilities with{" "}
            <strong className="font-semibold text-slate-900 dark:text-white">
              Microsoft Azure
            </strong>
            , I have spent the last 2 years building and shipping functional web
            software and internal tools across tech start-ups, business, and
            government initiatives.
          </p>
        </div>
      </div>
    </section>
  );
};
