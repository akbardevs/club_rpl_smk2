'use client'

import Image from 'next/image'

export default function FloatingIcons() {
  const icons = [
    { src: '/assets/tabler_brand-javascript.svg', position: 'top-32 left-32', delay: '0s', size: 'w-12 h-12' },
    { src: '/assets/devicon-plain_php.svg', position: 'top-80 left-96', delay: '1s', size: 'w-16 h-16' },
    { src: '/assets/icon-park-solid_html-five.png', position: 'top-20 right-32', delay: '2s', size: 'w-14 h-14' },
    { src: '/assets/eos-icons_iot.svg', position: 'top-60 right-80', delay: '0.5s', size: 'w-12 h-12' },
    { src: '/assets/streamline_css-three-solid.png', position: 'bottom-32 left-40', delay: '1.5s', size: 'w-15 h-15' },
    { src: '/assets/streamline-logos_laravel-logo-1-block.svg', position: 'bottom-80 right-40', delay: '2.5s', size: 'w-16 h-16' },
    { src: '/assets/tabler_brand-javascript.svg', position: 'bottom-40 left-96', delay: '3s', size: 'w-11 h-11' },
    { src: '/assets/devicon-plain_php.svg', position: 'top-96 right-96', delay: '0.8s', size: 'w-10 h-10' },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, index) => (
        <div
          key={index}
          className={`absolute ${icon.position} ${icon.size} animate-float opacity-40`}
          style={{ animationDelay: icon.delay }}
        >
          <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 flex items-center justify-center p-2">
            <Image
              src={icon.src}
              alt="Programming language icon"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  )
}