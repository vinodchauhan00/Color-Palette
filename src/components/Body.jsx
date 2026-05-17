import { useState, useRef } from 'react'

const initialColors = [
  { hex: '#9B5DE5', name: 'Amethyst' },
  { hex: '#F15BB5', name: 'Brilliant Rose' },
  { hex: '#FEE440', name: 'Maize' },
  { hex: '#00BBF9', name: 'Deep Sky Blue' },
  { hex: '#00F5D4', name: 'Turquoise' },
  { hex: '#FF6B6B', name: 'Coral Red' },
]

const colorNames = [
  'Amethyst', 'Brilliant Rose', 'Maize', 'Deep Sky Blue', 'Turquoise',
  'Coral Red', 'Sunset Orange', 'Mint Green', 'Lavender', 'Peach',
  'Sky Blue', 'Crimson', 'Golden Yellow', 'Forest Green', 'Hot Pink',
  'Navy Blue', 'Aqua', 'Magenta', 'Lime', 'Indigo', 'Teal', 'Salmon',
]

function randomHex() {
  const letters = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

function randomName() {
  return colorNames[Math.floor(Math.random() * colorNames.length)]
}

function getTextColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.55 ? '#1a1a1a' : '#ffffff'
}

const ColorStrip = ({ hex, name, onRandomize, onManualChange }) => {
  const inputRef = useRef()
  const textColor = getTextColor(hex)

  const handlePicker = (e) => {
    e.stopPropagation()
    inputRef.current.click()
  }

  return (
    <div
      className='flex-1 flex flex-col justify-end pb-8 cursor-pointer hover:flex-[1.15]'
      style={{ background: hex, transition: 'background 0.4s ease, flex 0.2s ease' }}
      onClick={onRandomize}
      title='Click strip = random color'
    >
      {/* hidden color input */}
      <input
        ref={inputRef}
        type='color'
        value={hex}
        onChange={(e) => onManualChange(e.target.value)}
        className='absolute opacity-0 w-0 h-0 pointer-events-none'
      />

      <div className='px-5'>
        {/* hex code — click to open color picker */}
        <div className='flex items-center gap-2 mb-1'>
          <p
            className='text-2xl font-bold tracking-widest'
            style={{ color: textColor }}
          >
            {hex.replace('#', '').toUpperCase()}
          </p>
          {/* pencil icon button */}
          <button
            onClick={handlePicker}
            title='Pick color manually'
            className='flex items-center justify-center w-7 h-7 rounded-full border transition-opacity opacity-60 hover:opacity-100'
            style={{
              borderColor: textColor,
              color: textColor,
              background: 'transparent',
            }}
          >
            <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
              <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
              <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
            </svg>
          </button>
        </div>

        <p
          className='text-sm tracking-wide'
          style={{ color: textColor, opacity: 0.7 }}
        >
          {name}
        </p>

        {/* hint labels */}
        <div className='mt-3 flex flex-col gap-1'>
          <p className='text-[10px] tracking-wide' style={{ color: textColor, opacity: 0.45 }}>
            🎲 click = random
          </p>
          <p className='text-[10px] tracking-wide' style={{ color: textColor, opacity: 0.45 }}>
            ✏️ pencil = pick
          </p>
        </div>
      </div>
    </div>
  )
}

const Body = () => {
  const [colors, setColors] = useState(initialColors)

  const handleRandomize = (index) => {
    setColors((prev) =>
      prev.map((c, i) =>
        i === index ? { hex: randomHex(), name: randomName() } : c
      )
    )
  }

  const handleManualChange = (index, newHex) => {
    setColors((prev) =>
      prev.map((c, i) =>
        i === index ? { ...c, hex: newHex } : c
      )
    )
  }

  return (
    <div className='flex flex-row flex-1 overflow-hidden'>
      {colors.map((c, i) => (
        <ColorStrip
          key={i}
          hex={c.hex}
          name={c.name}
          onRandomize={() => handleRandomize(i)}
          onManualChange={(newHex) => handleManualChange(i, newHex)}
        />
      ))}
    </div>
  )
}

export default Body