 export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-20">
        <h1 className="text-6xl font-bold mb-4">
          Usha Rathore 👋
        </h1>

        <p className="text-2xl text-gray-400 mb-6">
          AI & Full Stack Developer
        </p>

        <p className="max-w-2xl text-gray-500 mb-8">
          AI & Data Science Engineering student passionate about building
          intelligent applications, modern web experiences, and scalable software solutions.
        </p>

        <div className="flex gap-4">
          <a
  href="/RESUME.pdf"
  download
  className="border border-gray-500 px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
>
  Download Resume
</a>
          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
            View Projects
          </button>

          <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition">
            Contact Me
          </button>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-32 text-center">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Python",
            "JavaScript",
            "React",
            "Next.js",
            "Node.js",
            "MongoDB",
            "SQL",
            "Git",
            "Machine Learning",
          ].map((skill) => (
            <span
              key={skill}
              className="border border-gray-700 px-5 py-3 rounded-xl text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-32">
        <h2 className="text-4xl font-bold text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-white hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">
              Route Recall App
            </h3>

            <p className="text-gray-400">
              Route-guiding application using Google Maps API with route tracking,
              offline access, and navigation alerts.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-white hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">
              Voice Assistant
            </h3>

            <p className="text-gray-400">
              Python-based voice assistant supporting web search,
              automation, and speech recognition features.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-white hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">
              Crowd Counting System
            </h3>

            <p className="text-gray-400 duration-300">
              AI-powered crowd counting system using YOLO and MCNN
              for real-time people detection and analysis.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
     <section className="mt-32 text-center mb-20">
  <h2 className="text-4xl font-bold mb-6">
    Contact
  </h2>

  <div className="flex flex-col gap-4 text-gray-400">

    <a
      href="mailto:usharathore4@gmail.com"
      className="hover:text-white"
    >
      📧 usharathore4@gmail.com
    </a>

    <a
      href="https://github.com/UshaIHub"
      target="_blank"
      className="hover:text-white"
    >
      💻 GitHub
    </a>

    <a
      href="https://linkedin.com/in/usha-rathore-437b7b2b2"
      target="_blank"
      className="hover:text-white"
    >
      💼 LinkedIn
    </a>

  </div>
</section>
    </main>
  );
}