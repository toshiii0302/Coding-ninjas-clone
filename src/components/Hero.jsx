import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="bg-black">
      <div className="max-w-[1400px] mx-auto px-10 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8">
              Explore all our
              <span className="text-orange-500"> courses</span>
            </h1>

            <p className="text-gray-400 text-xl leading-relaxed mb-10 max-w-xl">
              Learn from industry experts and become job ready with
              industry-leading programs.
            </p>

            <button className="bg-orange-500 px-10 py-4 rounded-xl text-lg font-medium hover:bg-orange-600 transition">
              Explore Courses
            </button>
          </div>

          <div>
            <img
              src={heroImage}
              alt="Hero"
              className="rounded-3xl w-full max-w-2xl mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
