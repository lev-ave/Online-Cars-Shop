import  { Eye, ShieldCheck, Truck } from "lucide-react"
import Header from "../components/Header";

const values = [
  {
    title: "Radical transparency",
    text: "Full history reports, honest photos and clear pricing. No hidden fees, no surprises at the door.",
    icon: <Eye/>,
  },
  {
    title: "Certified quality",
    text: "Every vehicle passes a rigorous 150-point inspection by master technicians before it is listed.",
    icon: <ShieldCheck/>,
  },
  {
    title: "Delivered to you",
    text: "Shop from your sofa. We bring the car to your driveway, with a 7-day return window.",
    icon: <Truck/>,
  },
];

const timeline = [
  { year: "2016", text: "Started with 5 cars and a rented garage." },
  { year: "2019", text: "Launched fully online checkout and home delivery." },
  { year: "2022", text: "Opened our certified inspection center." },
  { year: "2025", text: "Crossed 12,000 happy drivers nationwide." },
];

function About() {
  return (
    <div className="min-h-screen bg-[#3e0000] font-sans text-[#f6ece6] antialiased">
      <Header/>
      <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-16 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -bottom-5 -left-5 h-full w-full rounded-4xl border border-red-400/40" />
          <img src="/images/aboutcar.jpeg" className="relative lg:h-128 sm:h-60 w-full rounded-4xl object-cover shadow-2xl shadow-black/50"/>
          <div className="absolute -right-4 top-8  rounded-2xl bg-[#f6ece6] px-5 py-4 text-[#3e0000] shadow-xl">
            <div className="text-3xl font-semibold">10+</div>
            <div className="text-xs font-medium uppercase tracking-widest">Years of passion</div>
          </div>
        </div>
        <div>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl"> Born from a love of the open road. </h2>
          <p className="mt-6 leading-relaxed text-[#f6ece6]/70">
            What began as a small garage and a shared obsession with great
            engineering has grown into one of the most trusted online car
            shops. We believed buying a car should be exciting, not exhausting.
          </p>
          <p className="mt-4 leading-relaxed text-[#f6ece6]/70">
            Today, every car we list is inspected, documented and priced fairly,
            so you can focus on the best part: the first drive.
          </p>
          <div className="mt-10 space-y-6 border-l border-white/10 pl-6">
            {timeline.map((t) => (
              <div className="relative">
                <span className="absolute left-[-1.85rem] top-1.5 h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="text-sm font-semibold text-red-400">{t.year}</span>
                <p className="text-[#f6ece6]/80">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Built on trust, driven by quality.</h2>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div className="group rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.07] to-transparent p-8 transition duration-300 hover:-translate-y-2 hover:border-red-400/50 hover:shadow-2xl hover:shadow-black/40">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-400 transition group-hover:bg-red-400 group-hover:text-[#3e0000]">
                  {v.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-[#f6ece6]/65">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;