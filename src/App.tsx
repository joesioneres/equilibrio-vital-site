import { BrowserRouter, MemoryRouter, Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import PoliticaPrivacidade from './pages/PoliticaPrivacidade'

// Ao abrir o HTML direto do disco (file://) ou dentro de um iframe srcdoc (about:),
// o histórico do navegador não é permitido; usa-se roteamento em memória.
const semHistorico =
  window.location.protocol === 'file:' ||
  window.location.protocol === 'about:' ||
  !window.location.pathname.startsWith('/')
const Roteador = semHistorico ? MemoryRouter : BrowserRouter

export default function App() {
  return (
    <Roteador>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Roteador>
  )
}
