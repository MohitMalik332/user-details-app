import { HashRouter as Router, Route, Routes } from "react-router-dom"
import './App.css'
import Home from "./pages/Home"
import UserDetails from "./pages/UserDetails"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </Router>
  )
}

export default App
