import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './styles/utilities.css'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
  <App />
</BrowserRouter>
)
