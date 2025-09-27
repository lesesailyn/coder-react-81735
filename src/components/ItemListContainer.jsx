import { useState, useEffect } from "react"
import { getProducts} from '../mock/AsyncService.jsx'
import ItemList from './ItemList.jsx'
import { useParams } from "react-router-dom"

const ItemListContainer =(props)=>{
    const [data, setData] = useState([])
    const {type }=useParams()
    console.log('categoria: ', type)
    useEffect(()=>{
        getProducts()
        .then((res)=> {
            if(type){
                setData(res.filter((prod)=> prod.category === type))
            }else {
                setData(res)
            }
        })
        .catch((error)=> console.error(error))
    },[type])

    console.log(data)

    return (
        <div>
            {props.mensaje && <h2>{props.mensaje}</h2>}
            <h1>{type && <span style={{textTransform:'capitalize'}}>{type}</span>}</h1>
            <div className='productos-container'>
                    <ItemList data={data}/>
            </div>
        </div>
    )
}
export default ItemListContainer