"use client";
import { useState } from "react";
import Link from "next/link";

const skills = [
  "Java",
  "C#",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "HTML",
  "CSS",
  "MySQL",
  "WordPress",
];

const projects = [
  {
    number: "01",
    title: "Parking Management System",
    description:
      "A Java-based application designed to manage parking slots and vehicle records.",
    technologies: "Java · OOP · MySQL",
    status: "Academic Project",
  },
  {
    number: "02",
    title: "Hotel Management System",
    description:
      "A hotel reservation and management application focused on simplifying room bookings.",
    technologies: "C# · .NET · Database",
    status: "In Progress",
  },
  {
    number: "03",
    title: "TechFore",
    description:
      "An entrepreneurial project focused on technology products and online business.",
    technologies: "WordPress · E-commerce · Business",
    status: "Business Project",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#080d18] text-white">
      

<nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1220]/50 backdrop-blur-2xl shadow-lg">
  <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

    <Link href="/" className="text-2xl font-bold text-white">
      MB<span className="text-blue-500">.</span>
    </Link>

    <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
      <a href="#about" className="hover:text-blue-400">About</a>
      <a href="#skills" className="hover:text-blue-400">Skills</a>
      <a href="#projects" className="hover:text-blue-400">Projects</a>
      <a href="#contact" className="hover:text-blue-400">Contact</a>
    </div>

    <a
      href="#contact"
      className="hidden rounded-full border border-blue-500/50 px-5 py-2.5 text-sm text-white transition hover:bg-blue-600 md:block"
    >
      Let's Talk
    </a>

    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="text-2xl text-white md:hidden"
      aria-label="Toggle navigation menu"
      aria-expanded={menuOpen}
    >
      {menuOpen ? "✕" : "☰"}
    </button>

  </div>

  {menuOpen && (
    <div className="border-t border-slate-800 bg-[#0b1220] px-6 py-5 md:hidden">
      <div className="flex flex-col gap-5 text-sm text-slate-300">
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>
    </div>
  )}
</nav>


      
<section className="mx-auto flex min-h-[75vh] max-w-6xl items-center px-6 py-20">
  <div className="max-w-3xl">

    <div className="animate-fade-up mb-7 flex items-center gap-3">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-400" />
      <p className="text-sm tracking-wide text-slate-400">
        Welcome to my portfolio
      </p>
    </div>

    <p className="animate-fade-up-delay mb-5 text-lg font-medium text-blue-400">
      Hello, I&apos;m
    </p>

    <h1 className="animate-fade-up-delay-2 text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
      Madhuka
      <br />
      <span className="text-blue-500">Bandara.</span>
    </h1>

    <h2 className="animate-fade-up mt-7 text-xl font-medium text-slate-200 sm:text-2xl">
      Software Engineering Undergraduate
    </h2>

    <p className="animate-fade-up mt-5 max-w-2xl text-base leading-8 text-slate-400">
      Passionate about software development, technology, and
      entrepreneurship. I enjoy turning ideas into practical digital
      solutions and continuously learning new technologies.
    </p>

    <div className="animate-fade-up mt-10 flex flex-wrap gap-4">
      <a
        href="#projects"
        className="rounded-lg bg-blue-600 px-7 py-3.5 font-medium transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
      >
        Explore My Work →
      </a>

      <a
        href="#contact"
        className="rounded-lg border border-slate-700 px-7 py-3.5 font-medium transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:text-blue-400"
      >
        Contact Me
      </a>
    </div>

    <div className="animate-fade-up mt-16 flex flex-wrap gap-8 border-t border-slate-800 pt-8 text-sm text-slate-400">
      <div>
        <p className="text-2xl font-bold text-white">01+</p>
        <p className="mt-1">Projects & Learning</p>
      </div>

      <div>
        <p className="text-2xl font-bold text-white">10+</p>
        <p className="mt-1">Technologies & Tools</p>
      </div>

      <div>
        <p className="text-2xl font-bold text-white">∞</p>
        <p className="mt-1">Learning Mindset</p>
      </div>
    </div>

  </div>
</section>

      
<section
  id="about"
  className="animate-fade-up border-t border-slate-800 bg-[#0b1220] px-6 py-24"
>
  <div className="mx-auto max-w-6xl">

    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        About Me
      </p>

      <h2 className="text-3xl font-bold text-white md:text-5xl">
        Turning Ideas Into
        <span className="text-blue-400"> Digital Solutions.</span>
      </h2>
    </div>

    <div className="grid gap-12 md:grid-cols-2">

      <div>
        <h3 className="mb-5 text-2xl font-semibold text-white">
          Who I Am
        </h3>

        <p className="mb-5 leading-8 text-slate-400">
          I am a Software Engineering undergraduate at Coventry
          University, passionate about technology, software
          development, and building meaningful digital solutions.
        </p>

        <p className="leading-8 text-slate-400">
          Alongside my academic journey, I explore real-world
          projects, web technologies, and entrepreneurial ideas.
          I enjoy learning new technologies, solving problems,
          and turning creative ideas into practical solutions.
        </p>
      </div>

      <div>
        <h3 className="mb-6 text-2xl font-semibold text-white">
          What I Focus On
        </h3>

        <div className="space-y-5">

          <div className="rounded-xl border border-slate-800 bg-[#111c30] p-5">
            <h4 className="mb-2 font-semibold text-white">
              Software Development
            </h4>
            <p className="text-sm leading-7 text-slate-400">
              Learning to build reliable applications and
              develop problem-solving skills.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111c30] p-5">
            <h4 className="mb-2 font-semibold text-white">
              Web Technologies
            </h4>
            <p className="text-sm leading-7 text-slate-400">
              Exploring modern web development and creating
              user-friendly digital experiences.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#111c30] p-5">
            <h4 className="mb-2 font-semibold text-white">
              Entrepreneurship
            </h4>
            <p className="text-sm leading-7 text-slate-400">
              Combining technology and business to explore
              new ideas and opportunities.
            </p>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>


     
<section
  id="skills"
  className="animate-fade-up border-t border-slate-800 bg-[#0b1220] px-6 py-24"
>
  <div className="mx-auto max-w-6xl">

    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        My Skills
      </p>

      <h2 className="text-3xl font-bold text-white md:text-5xl">
        Technologies & <span className="text-blue-400">Tools</span>
      </h2>

      <p className="mt-5 max-w-2xl leading-7 text-slate-400">
        Technologies and tools I am learning and working with
        throughout my software engineering journey.
      </p>
    </div>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {[
        {
          title: "Programming Languages",
          skills: ["Java", "C", "C#", "JavaScript"],
        },
        {
          title: "Web Development",
          skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
        },
        {
          title: "Database",
          skills: ["MySQL", "Oracle", "SQL"],
        },
        {
          title: "Development Tools",
          skills: ["Visual Studio", "VS Code", "NetBeans", "Git"],
        },
        {
          title: "Core Concepts",
          skills: ["OOP", "Data Structures", "Problem Solving"],
        },
        {
          title: "Currently Exploring",
          skills: ["AI Tools", "UI/UX", "Software Architecture"],
        },
      ].map((category) => (
        <div
          key={category.title}
          className="rounded-xl border border-slate-800 bg-[#111c30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500"
        >
          <h3 className="mb-5 text-lg font-semibold text-white">
            {category.title}
          </h3>

          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-700 bg-[#0b1220] px-3 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}

    </div>
  </div>
</section>


     

<section
  id="projects"
  className="border-t border-slate-800 bg-[#0b1220] px-6 py-24"
>
  <div className="mx-auto max-w-6xl">

    <div className="mb-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        My Work
      </p>

      <h2 className="text-3xl font-bold text-white md:text-5xl">
        Featured <span className="text-blue-400">Projects</span>
      </h2>

      <p className="mt-5 max-w-2xl leading-7 text-slate-400">
        A selection of projects that reflect my learning,
        technical skills, and passion for software development.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">

      {/* Project 01 */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111c30] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-500/10">

        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-sm text-blue-400">
              Java • MySQL
            </span>

            <span className="text-3xl font-bold text-slate-700 transition-colors duration-300 group-hover:text-blue-500">
              01
            </span>
          </div>

          <h3 className="mb-4 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
            Parking Management System
          </h3>

          <p className="mb-8 leading-7 text-slate-400">
            A Java-based application designed to manage parking
            operations, vehicle records, parking slots, and
            related information using a database.
          </p>

          <a
            href="https://github.com/madhukaerangabandara-bot/Parking-Management-System"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-all duration-300 hover:gap-4 hover:text-blue-300"
          >
            View on GitHub <span>→</span>
          </a>
        </div>
      </div>

      {/* Project 02 */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111c30] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-500/10">

        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-sm text-blue-400">
              C# • .NET • MySQL
            </span>

            <span className="text-3xl font-bold text-slate-700 transition-colors duration-300 group-hover:text-blue-500">
              02
            </span>
          </div>

          <h3 className="mb-4 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
            Hotel Management System
          </h3>

          <p className="mb-8 leading-7 text-slate-400">
            An academic software project focused on hotel room
            reservations and management, including room details,
            booking records, and customer information.
          </p>

          <span className="inline-flex rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400">
            In Development
          </span>
        </div>
      </div>

      {/* Project 03 */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111c30] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/70 hover:shadow-xl hover:shadow-blue-500/10">

        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-sm text-blue-400">
              Next.js • Tailwind CSS
            </span>

            <span className="text-3xl font-bold text-slate-700 transition-colors duration-300 group-hover:text-blue-500">
              03
            </span>
          </div>

          <h3 className="mb-4 text-xl font-bold text-white transition-colors group-hover:text-blue-400">
            Personal Portfolio Website
          </h3>

          <p className="mb-8 leading-7 text-slate-400">
            A personal portfolio website showcasing my background,
            technical skills, projects, and journey as a
            software engineering undergraduate.
          </p>

          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
            Currently Building
          </span>
        </div>
      </div>

    </div>
  </div>
</section>


     

<section
  id="contact"
  className="relative overflow-hidden border-t border-slate-800 bg-[#0b1220] px-6 py-24"
>
  <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

  <div className="relative mx-auto max-w-6xl">
    <div className="mb-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        Get In Touch
      </p>

      <h2 className="text-3xl font-bold text-white md:text-5xl">
        Let&apos;s Work{" "}
        <span className="text-blue-400">Together.</span>
      </h2>

      <p className="mt-5 max-w-2xl leading-7 text-slate-400">
        Have a project idea, an opportunity, or simply want to
        connect? I&apos;m always open to meaningful conversations
        and new experiences.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <a
          href="mailto:madhukaerangabandara@gmail.com"
          className="group block rounded-xl border border-slate-800 bg-[#111c30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#15233b]"
        >
          <p className="mb-2 text-sm text-slate-400">Email</p>
          <div className="flex items-center justify-between gap-3">
            <span className="break-all font-medium text-white">
              madhukaerangabandara@gmail.com
            </span>
            <span className="text-blue-400 transition group-hover:translate-x-1">↗</span>
          </div>
        </a>

        <a
          href="https://www.linkedin.com/in/madhuka-bandara-715201260"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-xl border border-slate-800 bg-[#111c30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#15233b]"
        >
          <p className="mb-2 text-sm text-slate-400">LinkedIn</p>
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">
              Connect with me
            </span>
            <span className="text-blue-400 transition group-hover:translate-x-1">↗</span>
          </div>
        </a>

        <a
          href="https://github.com/madhukabandara"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-xl border border-slate-800 bg-[#111c30] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#15233b]"
        >
          <p className="mb-2 text-sm text-slate-400">GitHub</p>
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">
              Explore my projects
            </span>
            <span className="text-blue-400 transition group-hover:translate-x-1">↗</span>
          </div>
        </a>
      </div>

      <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#142746] to-[#111c30] p-8 md:p-10">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-2xl text-blue-400">
            ↗
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Opportunities
          </p>

          <h3 className="mb-4 text-2xl font-bold text-white md:text-3xl">
            Open to New Possibilities.
          </h3>

          <p className="mb-8 leading-7 text-slate-400">
            I&apos;m interested in connecting with professionals,
            collaborating on projects, and exploring opportunities
            where I can contribute, grow, and create meaningful
            solutions.
          </p>

          <a
            href="mailto:madhukaerangabandara@gmail.com"
            className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Let&apos;s Connect <span>→</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>



     
<footer className="border-t border-slate-800 bg-[#080e1a] px-6 py-8">
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">

    <div>
      <h3 className="text-lg font-bold text-white">
        Madhuka Bandara<span className="text-blue-400">.</span>
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Software Engineering Undergraduate
      </p>
    </div>

    <div className="flex gap-6 text-sm text-slate-400">
      <a href="#home" className="transition hover:text-blue-400">
        Home
      </a>
      <a href="#about" className="transition hover:text-blue-400">
        About
      </a>
      <a href="#projects" className="transition hover:text-blue-400">
        Projects
      </a>
      <a href="#contact" className="transition hover:text-blue-400">
        Contact
      </a>
    </div>

    <p className="text-sm text-slate-500">
      © {new Date().getFullYear()} Madhuka Bandara.
      All rights reserved.
    </p>

  </div>
</footer>

    </main>
  );
}
