import Item from './Item'
import '../css/ItemList.css'

const ItemList = ({data}) => {
    return (
        <div className='card-productos' >
            {data.map((prod)=> (
                <Item key={prod.id} prod={prod}/>
            ))}
        </div>
    )
}

export default ItemList