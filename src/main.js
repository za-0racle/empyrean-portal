import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/style.css'
import App from './app/App.jsx'
import { AuthProvider } from './app/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(React.createElement(AuthProvider, null, React.createElement(App)))
