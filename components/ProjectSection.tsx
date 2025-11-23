export default function ProjectSection() {
  const projects = [
    {
      title: "Website Sekolah",
      description: "Pengembangan website resmi SMKN 2 Makassar dengan fitur lengkap",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      image: "🌐"
    },
    {
      title: "Aplikasi Perpustakaan",
      description: "Sistem manajemen perpustakaan digital untuk memudahkan siswa",
      tech: ["React", "Node.js", "MongoDB"],
      image: "📚"
    },
    {
      title: "E-Learning Platform",
      description: "Platform pembelajaran online untuk mendukung kegiatan belajar mengajar",
      tech: ["Vue.js", "Laravel", "MySQL"],
      image: "🎓"
    }
  ]

  return (
    <section id="project" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Proyek <span className="text-purple-400">Kami</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Lihat berbagai proyek yang telah dikembangkan oleh anggota Club RPL
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-purple-500">
              <div className="text-6xl mb-4 text-center">{project.image}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}