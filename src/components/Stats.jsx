function Stats() {
  const stats = [
    { number: "1.5M+", label: "Learners" },
    { number: "35K+", label: "Placements" },
    { number: "4.8/5", label: "Rating" },
    { number: "1000+", label: "Hiring Partners" },
  ];

  return (
    <section className="bg-black pt-32 pb-40">
      <div className="max-w-[1400px] mx-auto px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-[#151515] p-10 rounded-3xl border border-[#2B2B2B] text-center hover:border-orange-500 transition"
            >
              <h2 className="text-5xl md:text-6xl text-orange-500 font-bold mb-4">
                {item.number}
              </h2>

              <p className="text-gray-400 text-xl">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
