import { useMemo } from 'react'

function FAQ() {
  const items = useMemo(() => [
    { q: 'Shipping', a: 'Free shipping on all orders.' },
    { q: 'Warranty', a: '2-year warranty on all laptops.' },
    { q: 'Support', a: '24/7 support via the Contact page.' },
  ], [])

  return (
    <div className="page-container">
      <h2>FAQ</h2>
      <div className="accordion">
        {items.map((it, idx) => (
          <details key={idx}>
            <summary>{it.q}</summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

export default FAQ
