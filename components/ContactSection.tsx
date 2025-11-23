export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Hubungi <span className="text-purple-400">Kami</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Punya pertanyaan atau ingin bergabung? Jangan ragu untuk menghubungi kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📍</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Alamat</h3>
                <p className="text-gray-300">
                  SMKN 2 Makassar<br />
                  Jl. Daeng Tata Raya, Makassar<br />
                  Sulawesi Selatan 90224
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📧</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                <p className="text-gray-300">clubrpl@smkn2makassar.sch.id</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📱</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Social Media</h3>
                <div className="space-y-2">
                  <p className="text-gray-300">Instagram: @clubrpl_smkn2makassar</p>
                  <p className="text-gray-300">Discord: Club RPL SMKN 2</p>
                  <p className="text-gray-300">GitHub: github.com/clubrpl-smkn2</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">Kirim Pesan</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Nama</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Masukkan email Anda"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Pesan</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Tulis pesan Anda"
                ></textarea>
              </div>
              <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}