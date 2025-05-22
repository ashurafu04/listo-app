import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage"
import Login1 from "./pages/Login";
function App() {
    return (
        <div>
            <Routes>
                <Route path="/" element= { <HomePage /> } />
                <Route path="/categories" element= { <HomePage /> } />
                <Route path="/about" element= { <HomePage /> } />
                <Route path="/contact" element= { <HomePage /> } />
                <Route path="/login" element= { <Login1 /> } />
            </Routes>
        </div>
    )
}

export default App
