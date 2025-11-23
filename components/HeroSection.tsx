'use client'

import Image from 'next/image'
import FloatingIcons from './FloatingIcons'

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen gradient-bg overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/assets/LooperGroup.svg"
          alt="Background pattern"
          fill
          className="object-cover"
          priority
        />
      </div>
      <FloatingIcons />

      <div className="relative z-10 container mx-auto px-4 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-8 flex items-center justify-center gap-8">
            <div className="transform -rotate-12">
              <Image
                src="/assets/Frame.svg"
                alt="Left frame"
                width={80}
                height={49}
                className="w-20 h-auto"
              />
            </div>
            <div className="transform rotate-12">
              <Image
                src="/assets/Frame.svg"
                alt="Right frame"
                width={80}
                height={49}
                className="w-20 h-auto scale-x-[-1]"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Selamat Datang di{' '}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Club RPL
            </span>
            <br />
            SMKN 2 Makassar!
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            This isn&apos;t just an extracurricular club — it&apos;s a<br />
            place to learn, create, and connect.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
              Bergabung Sekarang
            </button>
            <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}