function Categories() {
  const categories = [
    "Popular",
    "Data Analytics",
    "Generative AI",
    "Software Development",
    "Data Science",
    "Machine Learning",
  ];

  return (
    <section className="bg-black pt-20 pb-16">
      <div className="max-w-[1400px] mx-auto px-10">
        <h2 className="text-5xl font-bold mb-12">For Working Professionals</h2>

        <div className="flex flex-wrap gap-4">
          {categories.map((item, index) => (
            <button
              key={index}
              className="bg-[#1A1A1A] border border-[#2B2B2B] px-8 py-4 rounded-full hover:border-orange-500 transition text-base"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
