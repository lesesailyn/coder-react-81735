import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import ItemListContainer from './components/ItemListContainer.jsx'
import NavBar from"./components/NavBar.jsx"

function App() {
  return (
    <>
    <NavBar/>
    <ItemListContainer mensaje="Bienvenidos a K-Fan Shop♥️"/>
    </>
  )
}

export default App
