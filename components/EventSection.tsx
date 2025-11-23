export default function EventSection() {
  const events = [
    {
      title: "Workshop Web Development",
      date: "25 November 2024",
      time: "13:00 - 16:00 WITA",
      location: "Lab Komputer RPL",
      description: "Belajar membuat website dari nol menggunakan HTML, CSS, dan JavaScript"
    },
    {
      title: "Hackathon SMKN 2",
      date: "2-3 Desember 2024",
      time: "08:00 - 17:00 WITA",
      location: "Aula Sekolah",
      description: "Kompetisi programming 24 jam untuk menciptakan solusi inovatif"
    },
    {
      title: "Tech Talk: AI & Machine Learning",
      date: "15 Desember 2024",
      time: "10:00 - 12:00 WITA",
      location: "Ruang Meeting",
      description: "Pembicara dari industri berbagi pengalaman tentang AI dan ML"
    }
  ]

  return (
    <section id="event" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Event <span className="text-purple-400">Mendatang</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Jangan lewatkan berbagai acara menarik yang akan diselenggarakan oleh Club RPL
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-gray-300 mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-2">
                      📅 {event.date}
                    </span>
                    <span className="flex items-center gap-2">
                      🕐 {event.time}
                    </span>
                    <span className="flex items-center gap-2">
                      📍 {event.location}
                    </span>
                  </div>
                </div>
                <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300 whitespace-nowrap">
                  Daftar Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}