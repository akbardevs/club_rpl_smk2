'use client'

import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="bg-white/90 px-6 py-2 rounded-full">
          <span className="text-black font-semibold text-lg">logo</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-white hover:text-purple-300 transition-colors font-medium">
            Home
          </a>
          <a href="#project" className="text-white hover:text-purple-300 transition-colors font-medium">
            Project
          </a>
          <a href="#event" className="text-white hover:text-purple-300 transition-colors font-medium">
            Event
          </a>
          <a href="#about" className="text-white hover:text-purple-300 transition-colors font-medium">
            About Us
          </a>
          <a href="#contact" className="text-white hover:text-purple-300 transition-colors font-medium">
            Contact
          </a>
        </nav>

        <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300 flex items-center gap-2">
          Join Now!! ✨
        </button>

        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-sm">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            <a href="#home" className="block text-white hover:text-purple-300 transition-colors">Home</a>
            <a href="#project" className="block text-white hover:text-purple-300 transition-colors">Project</a>
            <a href="#event" className="block text-white hover:text-purple-300 transition-colors">Event</a>
            <a href="#about" className="block text-white hover:text-purple-300 transition-colors">About Us</a>
            <a href="#contact" className="block text-white hover:text-purple-300 transition-colors">Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}