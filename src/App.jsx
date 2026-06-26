import { useState, useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import './App.css'

function App() {
  const [text, setText] = useState('https://example.com')
  const [size, setSize] = useState(256)
  const [logo, setLogo] = useState(null)
  const qrRef = useRef(null)

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setLogo(reader.result)
    reader.readAsDataURL(file)
  }

  const removeLogo = () => {
    setLogo(null)
  }

  const imageSettings = logo
    ? { src: logo, height: size * 0.25, width: size * 0.25, excavate: true }
    : undefined

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = `qr-${text.slice(0, 20).replace(/[^a-z0-9]/gi, '_')}.png`
    a.click()
  }

  return (
    <div className="app">
      <h1>QR Generator</h1>

      <div className="qr-wrapper" ref={qrRef}>
        {text.trim() ? (
          <QRCodeCanvas value={text.trim()} size={size} level="H" imageSettings={imageSettings} />
        ) : (
          <div className="placeholder" style={{ width: size, height: size }}>
            Enter text to generate
          </div>
        )}
      </div>

      <div className="controls">
        <label>
          Text / URL
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Enter text or URL..." />
        </label>

        <label>
          Size: {size}px
          <input type="range" min="128" max="512" value={size} onChange={e => setSize(Number(e.target.value))} />
        </label>

        {!logo ? (
          <label className="file-label">
            Add Logo
            <input type="file" accept="image/*" onChange={handleLogoUpload} hidden />
          </label>
        ) : (
          <div className="logo-row">
            <span className="logo-name">Logo added</span>
            <button className="remove-btn" onClick={removeLogo}>Remove</button>
          </div>
        )}

        <button onClick={downloadQR}>Download PNG</button>
      </div>
    </div>
  )
}

export default App
