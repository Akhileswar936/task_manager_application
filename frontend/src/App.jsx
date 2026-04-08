import Insert from "./pages/Insert.jsx"
import Home from './pages/Home.jsx'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Update from "./pages/Update.jsx"
import View from "./pages/View.jsx"
function App() {
  return (
    <>
      <BrowserRouter>
           <Routes>
               <Route path="/" element={<Home/>}></Route>
               <Route path="/create" element={<Insert/>}></Route>
               <Route path="/update/:id" element={<Update/>}></Route>
               <Route path="/view/:id" element={<View/>}></Route>
           </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
