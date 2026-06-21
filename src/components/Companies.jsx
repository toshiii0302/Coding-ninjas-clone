function Companies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Adobe",
    "Flipkart",
    "Paytm",
  ];

  return (
    <section className="bg-black pt-8 pb-24">
      {" "}
      <div className="max-w-[1400px] mx-auto px-10">
        ```
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Our Learners Work At
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {companies.map((company, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-[#2B2B2B] rounded-2xl p-6 text-center text-xl font-semibold hover:border-orange-500 transition"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
      <div className="h-8"></div>
    </section>
  );
}

export default Companies;
