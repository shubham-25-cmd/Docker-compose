import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get('/api/products')
      .then(response => {
        setProducts(response.data.products)
      })
      .catch(error => console.log(error))
  }, [])

  return (
    <div className='app'>
      <h1>Product List</h1>

      <ul>
        {products.map(product => {
          return (
            <li key={product.id}>
              {product.name} - ${product.price}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default App