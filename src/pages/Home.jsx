import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Stats from "../components/Stats";
import Courses from "../components/Courses";
import Companies from "../components/Companies";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      {" "}
      <Navbar />
      ```
      <Hero />
      <div className="py-12">
        <Categories />
      </div>
      <div className="py-16">
        <Stats />
      </div>
      <Courses />
      <Companies />
      <div className="py-24">
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}

export default Home;
