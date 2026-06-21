function Testimonials() {
  return (
    <section className="bg-black pt-24 pb-32">
      {" "}
      <div className="max-w-[1400px] mx-auto px-10">
        ```
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-32">
          Student Testimonials
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="bg-[#151515] p-10 rounded-3xl border border-[#2B2B2B]">
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              The courses helped me crack product-based company interviews.
            </p>

            <h3 className="font-semibold text-2xl mb-2">Rahul</h3>

            <p className="text-orange-500 text-lg">Google</p>
          </div>

          <div className="bg-[#151515] p-10 rounded-3xl border border-[#2B2B2B]">
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              The mentorship and placement support were amazing.
            </p>

            <h3 className="font-semibold text-2xl mb-2">Priya</h3>

            <p className="text-orange-500 text-lg">Microsoft</p>
          </div>

          <div className="bg-[#151515] p-10 rounded-3xl border border-[#2B2B2B]">
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              The DSA curriculum was extremely well structured.
            </p>

            <h3 className="font-semibold text-2xl mb-2">Aman</h3>

            <p className="text-orange-500 text-lg">Amazon</p>
          </div>
          <div className="h-8"></div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
