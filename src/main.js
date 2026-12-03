import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/style.css'
import './styles/design-system.css'
import './styles/showcase.css'
import App from './app/App.jsx'
import { AuthProvider } from './app/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(React.createElement(AuthProvider, null, React.createElement(App)))
