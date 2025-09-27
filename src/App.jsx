import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import ItemListContainer from './components/ItemListContainer.jsx'
import NavBar from"./components/NavBar.jsx"
import ItemDetailContainer from './components/ItemDetailContainer.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Error from './components/Error.jsx'

function App() {
  return (
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path='/' element={<ItemListContainer mensaje="Bienvenidos a K-Fan Shop♥️"/>} />
      <Route path='/category/:type' element={<ItemListContainer/>} />
      <Route path='/item/:id' element={<ItemDetailContainer/>} />
      <Route path='*' element={<Error/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
