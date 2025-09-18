import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './components/ep1/App'
// import App from './components/ep2/App'
// import App from './components/ep3/App'
// import App from './components/ep4/App'
import App from './components/ep5/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
