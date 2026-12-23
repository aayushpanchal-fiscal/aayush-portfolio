export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[#1e222b] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f97316]">
              01 / About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f8fafc] sm:text-4xl">
              About Me
            </h2>
          </div>

          <div className="space-y-6 text-base font-light leading-relaxed tracking-normal text-[#cbd5e1] md:col-span-8 sm:text-lg md:text-xl">
            <p className="text-[#f8fafc]">
              I&apos;m Aayush Panchal, currently pursuing Chartered Accountancy
              (CA) alongside a Bachelor of Commerce (B.Com) at Renaissance
              University, Indore.
            </p>
            <p>
              I have a strong interest in finance, accounting, taxation,
              corporate law, and entrepreneurship. I enjoy learning how
              businesses operate, manage finances, and grow.
            </p>
            <p>
              Alongside my studies, I explore practical business and accounting
              concepts and offer assistance with accounting, taxation, and
              business-related services. I believe in continuous learning,
              developing practical skills, and understanding concepts beyond
              textbooks. My long-term goal is to combine financial knowledge
              with entrepreneurial thinking, gain meaningful experience, and
              contribute to building sustainable business ventures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}