import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card shadow">
            <div className="card-body text-center">
              <h1 className="card-title mb-4">Welcome to Edelweiss</h1>
              <p className="lead mb-4">
                A React + Vite + Bootstrap starter template
              </p>
              
              <div className="mb-4">
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => setCount((count) => count + 1)}
                >
                  Count is {count}
                </button>
              </div>
              
              <div className="alert alert-info">
                <p className="mb-0">
                  Edit <code>src/App.jsx</code> and save to test HMR (Hot Module Replacement)
                </p>
              </div>
              
              <div className="mt-4">
                <a 
                  href="https://react.dev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary me-2"
                >
                  Learn React
                </a>
                <a 
                  href="https://vitejs.dev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-success me-2"
                >
                  Learn Vite
                </a>
                <a 
                  href="https://getbootstrap.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-info"
                >
                  Learn Bootstrap
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
