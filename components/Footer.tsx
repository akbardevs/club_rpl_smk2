export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="bg-white/90 px-4 py-2 rounded-lg inline-block mb-4">
              <span className="text-black font-semibold text-lg">Club RPL</span>
            </div>
            <p className="text-gray-300">
              Komunitas programming siswa SMKN 2 Makassar yang berfokus pada
              pengembangan teknologi dan inovasi.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-purple-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-purple-400 transition-colors">About</a></li>
              <li><a href="#project" className="text-gray-300 hover:text-purple-400 transition-colors">Projects</a></li>
              <li><a href="#event" className="text-gray-300 hover:text-purple-400 transition-colors">Events</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Tutorials</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Connect</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Instagram</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Discord</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">GitHub</a></li>
              <li><a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Club RPL SMKN 2 Makassar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}