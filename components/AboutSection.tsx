export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tentang <span className="text-purple-400">Club RPL</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Club RPL SMKN 2 Makassar adalah komunitas siswa yang berfokus pada pengembangan
            keterampilan programming dan teknologi informasi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
            <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">💻</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Belajar Programming</h3>
            <p className="text-gray-300">
              Pelajari berbagai bahasa pemrograman mulai dari dasar hingga tingkat lanjut
              dengan mentor berpengalaman.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
            <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Proyek Kolaboratif</h3>
            <p className="text-gray-300">
              Kerjakan proyek-proyek menarik bersama tim dan kembangkan portfolio
              programming yang impressive.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors">
            <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mb-6">
              <span className="text-2xl">🌐</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Networking</h3>
            <p className="text-gray-300">
              Bertemu dengan sesama programmer, berbagi pengalaman, dan membangun
              koneksi di dunia teknologi.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}