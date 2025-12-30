import { useEffect, useRef, useState } from 'react'

function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hi! How can I help you?' }])
  const [input, setInput] = useState('')
  const panelRef = useRef(null)
  const rootRef = useRef(null)
  const dragRef = useRef({ dragging: false, offsetX: 0, offsetY: 0 })
  const [pos, setPos] = useState(() => {
    const s = localStorage.getItem('chatbot-pos')
    return s ? JSON.parse(s) : { x: 0, y: 0 }
  })

  useEffect(() => {
    localStorage.setItem('chatbot-pos', JSON.stringify(pos))
  }, [pos])

  const send = () => {
    if (!input.trim()) return
    const q = input.trim()
    setMessages((m) => [...m, { role: 'user', text: q }])
    setInput('')
    const lower = q.toLowerCase()
    let reply = 'Please provide more details.'
    if (/(hi|hello|hey)/.test(lower)) reply = 'Hello! How can I assist you today?'
    else if (lower.includes('price') || lower.includes('cost')) reply = 'Prices are shown on each product card.'
    else if (lower.includes('order')) reply = 'Add items to Cart and submit your order. You will see order status instantly.'
    else if (lower.includes('delivery')) reply = 'We offer cash on delivery and online payment.'
    else if (lower.includes('refund') || lower.includes('return')) reply = 'Returns are accepted within 7 days if unopened.'
    else if (lower.includes('email')) reply = 'Use the Contact page. Messages send via EmailJS.'
    else if (lower.includes('hp') || lower.includes('dell') || lower.includes('apple') || lower.includes('samsung')) reply = 'You can view these in Products and add to cart.'
    setMessages((m) => [...m, { role: 'bot', text: 'Typing…' }])
    setTimeout(() => {
      setMessages((m) => {
        const idx = m.findIndex((x) => x.role === 'bot' && x.text === 'Typing…')
        if (idx !== -1) {
          const next = [...m]
          next.splice(idx, 1, { role: 'bot', text: reply })
          return next
        }
        return [...m, { role: 'bot', text: reply }]
      })
    }, 600)
  }

  const startDragWithCoords = (x, y, sizeW, sizeH) => {
    const rect = (rootRef.current || panelRef.current)?.getBoundingClientRect() || { left: pos.x, top: pos.y }
    dragRef.current.dragging = true
    dragRef.current.offsetX = x - rect.left
    dragRef.current.offsetY = y - rect.top
    dragRef.current.curW = sizeW
    dragRef.current.curH = sizeH
    window.addEventListener('mousemove', onDrag)
    window.addEventListener('mouseup', endDrag)
    window.addEventListener('touchmove', onDragTouch, { passive: false })
    window.addEventListener('touchend', endDrag)
  }
  const startMouse = (e) => {
    const panel = panelRef.current
    const pw = panel ? panel.offsetWidth : 320
    const ph = panel ? panel.offsetHeight : 420
    startDragWithCoords(e.clientX, e.clientY, pw, ph)
  }
  const startTouch = (e) => {
    const t = e.touches[0]
    if (t) {
      const panel = panelRef.current
      const pw = panel ? panel.offsetWidth : 320
      const ph = panel ? panel.offsetHeight : 420
      startDragWithCoords(t.clientX, t.clientY, pw, ph)
    }
  }
  const onDrag = (e) => {
    if (!dragRef.current.dragging) return
    const w = window.innerWidth
    const h = window.innerHeight
    let x = e.clientX - dragRef.current.offsetX
    let y = e.clientY - dragRef.current.offsetY
    const pw = dragRef.current.curW || 320
    const ph = dragRef.current.curH || 420
    x = Math.min(Math.max(8, x), w - pw - 8)
    y = Math.min(Math.max(8, y), h - ph - 8)
    setPos({ x, y })
  }
  const onDragTouch = (e) => {
    if (!dragRef.current.dragging) return
    const t = e.touches[0]
    if (!t) return
    const w = window.innerWidth
    const h = window.innerHeight
    let x = t.clientX - dragRef.current.offsetX
    let y = t.clientY - dragRef.current.offsetY
    const pw = dragRef.current.curW || 320
    const ph = dragRef.current.curH || 420
    x = Math.min(Math.max(8, x), w - pw - 8)
    y = Math.min(Math.max(8, y), h - ph - 8)
    setPos({ x, y })
    e.preventDefault()
  }
  const endDrag = () => {
    dragRef.current.dragging = false
    window.removeEventListener('mousemove', onDrag)
    window.removeEventListener('mouseup', endDrag)
    window.removeEventListener('touchmove', onDragTouch)
    window.removeEventListener('touchend', endDrag)
  }

  return (
    <div ref={rootRef} className="chatbot" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>
      <button
        className="chatbot-toggle"
        onClick={() => setOpen((v) => !v)}
        onMouseDown={(e) => startDragWithCoords(e.clientX, e.clientY, 60, 60)}
        onTouchStart={(e) => {
          const t = e.touches[0]
          if (t) startDragWithCoords(t.clientX, t.clientY, 60, 60)
        }}
      >💬</button>
      {open && (
        <div ref={panelRef} className="chatbot-panel">
          <div className="chatbot-header" onMouseDown={startMouse} onTouchStart={startTouch}>
            <div>Assistant</div>
            <button className="btn" onClick={() => setOpen(false)}>Close</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>{m.text}</div>
            ))}
            {messages.some((m) => m.text === 'Typing…') && <div className="typing">Assistant is typing…</div>}
          </div>
          <div className="chatbot-input">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message"
              />
              <button type="submit">Send</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Chatbot
