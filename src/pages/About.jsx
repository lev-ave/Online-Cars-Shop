import Header from "../components/Header";

const items = [
  {
    icon: "🏎️",
    title: "Quality First",
    description: "We focus on bringing you carefully selected vehicles that meet high standards of quality."
  },
  {
    icon: "🤝",
    title: "Customer First",
    description: "Your satisfaction matters. We aim to make every step of your journey simple and transparent."
  },
  {
    icon: "✨",
    title: "Passion for Cars",
    description: "Our love for automobiles inspires us to help you discover a car that fits your lifestyle."
  }
];

function About() {
  return (
    <div className="min-h-screen bg-[#3e0000] text-white overflow-hidden">
      <Header />
      <section className="px-6 py-10 bg-[#3e0000]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4"> Our Mission & Values </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-5 leading-7"> 
              Welcome to our online car shop. We believe that
              finding your dream car should be an exciting
              experience. Our passion for automobiles drives
              us to bring you quality, style, and exceptional
              service. Everything we do is built around making 
              your car buying experience better and easier. 
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:-translate-y-2 transition duration-300">
                <div className="text-4xl mb-6"> {item.icon} </div>
                <h3 className="text-xl font-bold mb-4"> {item.title} </h3>
                <p className="text-white/65 leading-7"> {item.description} </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;


