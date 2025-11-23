'use client'

export default function FloatingIcons() {
  const icons = [
    { name: 'JS', position: 'top-32 left-32', delay: '0s', size: 'w-12 h-12' },
    { name: 'PHP', position: 'top-80 left-96', delay: '1s', size: 'w-16 h-16' },
    { name: 'Python', position: 'top-20 right-32', delay: '2s', size: 'w-14 h-14' },
    { name: 'WiFi', position: 'top-60 right-80', delay: '0.5s', size: 'w-12 h-12' },
    { name: 'React', position: 'bottom-32 left-40', delay: '1.5s', size: 'w-15 h-15' },
    { name: 'Code', position: 'bottom-80 right-40', delay: '2.5s', size: 'w-13 h-13' },
    { name: 'Terminal', position: 'bottom-40 left-96', delay: '3s', size: 'w-11 h-11' },
    { name: 'Git', position: 'top-96 right-96', delay: '0.8s', size: 'w-10 h-10' },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, index) => (
        <div
          key={index}
          className={`absolute ${icon.position} ${icon.size} animate-float opacity-30`}
          style={{ animationDelay: icon.delay }}
        >
          <div className="w-full h-full bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 flex items-center justify-center">
            <span className="text-white font-bold text-xs">
              {getIconSymbol(icon.name)}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function getIconSymbol(name: string): string {
  switch (name) {
    case 'JS': return 'JS'
    case 'PHP': return 'PHP'
    case 'Python': return '🐍'
    case 'WiFi': return '📶'
    case 'React': return '⚛️'
    case 'Code': return '</>'
    case 'Terminal': return '⌨️'
    case 'Git': return 'Git'
    default: return '💻'
  }
}