import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValue, useTransform } from "motion/react";
import { workData } from "./assets/assets";
import photo from "./assets/user-image.jpg";

const EMAIL = "omaralalfy30@gmail.com";
const links = [
  ["GitHub", "https://github.com/omar304050"],
  ["LinkedIn", "https://www.linkedin.com/in/omar-alalfy-b2463429b/"],
  ["Instagram", "https://www.instagram.com/omaralfy_?igsh=cXV5cGN1ZWtna2Nn&utm_source=qr"],
];
const stack = ["React", "Vue", "JavaScript", "Tailwind", "HTML / CSS", "Vite", "Motion", "Figma", "Git"];

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

function Glow() {
  const x = useMotionValue(-500), y = useMotionValue(-500);
  useEffect(() => {
    const m = (e) => { x.set(e.clientX - 250); y.set(e.clientY - 250); };
    window.addEventListener("pointermove", m);
    return () => window.removeEventListener("pointermove", m);
  }, []);
  return <motion.div style={{ x, y }} className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-acid/10 blur-[120px] pointer-events-none z-0" />;
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/70 backdrop-blur-md text-paper">
      <div className="flex items-center justify-between px-6 md:px-12 py-5 font-mono text-xs uppercase tracking-widest">
        <a href="#top">Omar Alalfy ©26</a>
        <nav className="hidden md:flex gap-8">
          {["work", "about", "contact"].map((s) => <a key={s} href={`#${s}`} className="hover:underline">{s}</a>)}
        </nav>
        <a href="/Omaralalfy.pdf" download className="border border-white/60 rounded-full px-4 py-1.5 hover:bg-paper hover:text-ink transition">CV ↓</a>
      </div>
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const words = ["Frontend", "developer"];
  return (
    <section id="top" className="relative flex flex-col justify-start md:justify-end min-h-0 md:min-h-screen px-6 md:px-12 pt-28 pb-14 md:pt-32 md:pb-10">
      <motion.div style={{ y }}>
        <motion.p {...reveal} className="font-mono text-xs md:text-sm uppercase tracking-widest text-acid mb-5 mt-6 md:mt-0">
          ● Available for work · Egypt
        </motion.p>
        <h1 className="font-bold leading-[0.85] tracking-tighter text-[15vw] md:text-[9vw] xl:text-[8rem] uppercase">
          {words.map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }} animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
                className={`block ${i === 1 ? "font-serif italic font-normal normal-case text-acid" : ""}`}
              >{w}</motion.span>
            </span>
          ))}
        </h1>
      </motion.div>
      <div className="mt-8 md:mt-12 grid md:grid-cols-[1fr_auto] gap-8 items-end">
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="max-w-xl text-base md:text-lg text-paper/70 leading-snug">
          I'm <span className="text-paper">Omar Alalfy</span>. I build fast, clean interfaces in React and Vue:
          dashboards, AI chat apps and a full lab management system.
        </motion.p>
        <a href="#work" className="hidden md:flex font-mono text-xs uppercase tracking-widest items-center gap-3 group">
          Selected work <span className="inline-block group-hover:translate-y-1 transition text-acid text-xl">↓</span>
        </a>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...stack, ...stack];
  return (
    <div className="border-y border-paper/15 py-5 overflow-hidden bg-acid text-ink">
      <div className="marquee flex w-max gap-10 whitespace-nowrap text-2xl md:text-3xl font-bold uppercase tracking-tight">
        {row.concat(row).map((s, i) => <span key={i} className="flex gap-10">{s}<span className="font-serif italic font-normal">✦</span></span>)}
      </div>
    </div>
  );
}

function Work() {
  const [hover, setHover] = useState(null);
  const my = useMotionValue(0);
  const sy = useSpring(my, { stiffness: 200, damping: 25 });
  const ref = useRef(null);
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); my.set(e.clientY - r.top - 120); };
  return (
    <section id="work" className="px-6 md:px-12 py-20 relative">
      <motion.div {...reveal} className="flex items-end justify-between mb-8">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Work<span className="text-acid">.</span></h2>
        <span className="font-mono text-xs text-paper/50">({String(workData.length).padStart(2, "0")})</span>
      </motion.div>
      <div ref={ref} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative border-t border-paper/20">
        {workData.map((w, i) => (
          <motion.a
            key={w.title} href={w.link} target="_blank" rel="noreferrer"
            {...reveal} onMouseEnter={() => setHover(i)}
            className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[60px_1.3fr_1fr_auto] items-center gap-4 md:gap-8 py-5 border-b border-paper/20 hover:px-4 hover:bg-paper hover:text-ink transition-all duration-500"
          >
            <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-2xl md:text-4xl font-bold tracking-tight uppercase">{w.title}</span>
            <span className="hidden lg:block text-sm opacity-60 max-w-[180px]">{w.description}</span>
            <span className="text-2xl group-hover:rotate-45 transition">↗</span>
          </motion.a>
        ))}
        <motion.div
          style={{ y: sy }}
          className={`hidden md:block absolute top-0 right-24 w-60 transition-opacity duration-300 ${hover === null ? "opacity-0" : "opacity-100"} aspect-[4/3] rounded-xl overflow-hidden pointer-events-none z-10 shadow-2xl border border-paper/20`}
        >
          {workData.map((w, i) => (
            <img key={w.title} src={w.bgImage} alt="" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`} />
          ))}
        </motion.div>
      </div>
      <div className="md:hidden grid gap-4 mt-8">
        {workData.slice(0, 2).map((w) => <img key={w.title} src={w.bgImage} alt={w.title} className="rounded-xl border border-paper/20" />)}
      </div>
    </section>
  );
}

function About() {
  const cards = [
    ["01", "Build", "React and Vue interfaces, from dashboards to AI chat apps."],
    ["02", "Polish", "Responsive layouts, smooth motion, clean readable code."],
    ["03", "Ship", "Real projects live on the web, including a full lab management system."],
  ];
  return (
    <section id="about" className="px-6 md:px-12 py-20 border-t border-paper/15">
      <div className="grid lg:grid-cols-[360px_1fr] gap-16">
        <motion.div {...reveal} className="relative w-64 md:w-80 lg:w-full">
          <img src={photo} alt="Omar Alalfy" className="w-full grayscale contrast-110 rounded-sm" />
          <div className="absolute -bottom-4 -right-4 bg-acid text-ink font-mono text-xs uppercase px-3 py-2 rotate-3">Hi, I'm Omar</div>
        </motion.div>
        <div>
          <motion.h2 {...reveal} className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1]">
            Interfaces that feel <span className="font-serif italic font-normal text-acid">alive</span>, code that stays simple.
          </motion.h2>
          <motion.p {...reveal} className="mt-8 max-w-2xl text-lg text-paper/70">
            I'm a frontend developer with one year of professional experience, working mainly with React and Vue.
            I study Engineering at Ain Shams University and I like turning messy problems into clean, fast screens.
          </motion.p>
          <div className="grid md:grid-cols-3 gap-4 mt-14">
            {cards.map(([n, t, d]) => (
              <motion.div key={n} {...reveal} whileHover={{ y: -6 }} className="border border-paper/20 rounded-2xl p-6 hover:border-acid transition">
                <span className="font-mono text-xs text-acid">{n}</span>
                <h3 className="text-2xl font-bold mt-6 mb-2">{t}</h3>
                <p className="text-sm text-paper/60">{d}</p>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-10">
            {stack.map((s) => <span key={s} className="font-mono text-xs border border-paper/25 rounded-full px-4 py-2">{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [result, setResult] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setResult("Sending...");
    const fd = new FormData(e.target);
    fd.append("access_key", "14aeec13-76c9-420f-a179-46580b1f2928");
    try {
      const r = await (await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd })).json();
      setResult(r.success ? "Sent. Thank you!" : r.message);
      if (r.success) e.target.reset();
    } catch { setResult("Something went wrong. Email me directly."); }
  };
  const field = "w-full bg-transparent border-b border-ink/30 py-4 outline-none focus:border-ink placeholder:text-ink/40 text-lg";
  return (
    <section id="contact" className="bg-paper text-ink px-6 md:px-12 py-20 rounded-t-[2.5rem]">
      <motion.h2 {...reveal} className="text-[15vw] md:text-[8vw] xl:text-[7rem] font-bold tracking-tighter leading-[0.85] uppercase">
        Let's <span className="font-serif italic font-normal">talk</span><span className="text-[#7a9a00]">.</span>
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-16 mt-10">
        <motion.div {...reveal}>
          <a href={`mailto:${EMAIL}`} className="text-xl md:text-3xl font-bold underline decoration-2 underline-offset-8 break-all">{EMAIL}</a>
          <div className="flex gap-3 flex-wrap mt-10">
            {links.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-widest border border-ink rounded-full px-5 py-2.5 hover:bg-ink hover:text-paper transition">{n} ↗</a>)}
          </div>
        </motion.div>
        <motion.form {...reveal} onSubmit={submit}>
          <input name="name" required placeholder="Your name" className={field} />
          <input name="email" type="email" required placeholder="Your email" className={field} />
          <textarea name="message" required rows="4" placeholder="Tell me about your project" className={field} />
          <button className="mt-8 bg-ink text-paper rounded-full px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-acid hover:text-ink transition">Send message →</button>
          <p className="mt-4 text-sm">{result}</p>
        </motion.form>
      </div>
      <p className="mt-24 font-mono text-xs uppercase tracking-widest text-ink/50 flex justify-between"><span>© {new Date().getFullYear()} Omar Alalfy</span><a href="#top">Back to top ↑</a></p>
    </section>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div className="grain relative">
      <motion.div style={{ scaleX: w }} className="fixed top-0 left-0 right-0 h-[3px] bg-acid origin-left z-[70]" />
      <Glow /><Nav />
      <main className="relative z-10"><Hero /><Marquee /><Work /><About /><Contact /></main>
    </div>
  );
}
