import course1 from "../assets/course1.png";
import course2 from "../assets/course2.png";
import course3 from "../assets/course3.png";

function Courses() {
  const courses = [
    {
      image: course1,
      institute: "IIT Madras",
      title: "Professional Certification in Data Analytics with GenAI",
      duration: "6 Months",
    },
    {
      image: course2,
      institute: "IIT Guwahati",
      title: "PG Certification in Data Analytics with GenAI",
      duration: "6 Months",
    },
    {
      image: course3,
      institute: "IIT Patna",
      title: "Professional Certification in Data Analytics",
      duration: "6 Months",
    },
  ];

  return (
    <section className="bg-black pt-24 pb-32">
      <div className="max-w-[1400px] mx-auto px-10">
        ```
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-24">
          Popular Courses
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-[#2B2B2B] rounded-3xl overflow-hidden hover:border-orange-500 transition duration-300 hover:-translate-y-2"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-8">
                <p className="text-gray-400 text-lg mb-4">{course.institute}</p>

                <h3 className="text-2xl font-semibold leading-relaxed mb-6 min-h-[110px]">
                  {course.title}
                </h3>

                <p className="text-gray-500 text-lg mb-8">{course.duration}</p>

                <div className="flex gap-3 flex-wrap">
                  <span className="bg-[#222] px-4 py-2 rounded-full text-sm">
                    10+ AI Tools
                  </span>

                  <span className="bg-[#222] px-4 py-2 rounded-full text-sm">
                    IIT Certification
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* EXTRA GAP AFTER COURSES */}
        <div className="h-8"></div>
      </div>
    </section>
  );
}

export default Courses;
