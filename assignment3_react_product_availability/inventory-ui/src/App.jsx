import { useState } from 'react'

function App() {
  const [productId, setProductId] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const checkAvailability = async () => {
    const id = productId.trim()

    if (!id) {
      setResult('Please enter a Product ID')
      return
    }

    setLoading(true)
    setResult('')

    try {
      const response = await fetch(`/api/orders/check/${encodeURIComponent(id)}`)
      const data = await response.text()

      if (!response.ok) {
        throw new Error(data || 'Unable to check availability')
      }

      setResult(data)
    } catch (error) {
      setResult(error.message || 'Unable to connect to the Order Service')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="container">
        <h1>Product Availability</h1>
        <p className="subtitle">Check whether a product is currently available.</p>

        <input
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkAvailability()}
          placeholder="Enter Product ID"
          aria-label="Product ID"
        />

        <button onClick={checkAvailability} disabled={loading}>
          {loading ? 'Checking...' : 'Check Availability'}
        </button>

        {result && <h3 className="result">{result}</h3>}
      </div>
    </div>
  )
}

export default App
