import '../css/ItemDetail.css'

const ItemDetail = ({detalle}) => {
    return (
        <div>
            <h2>Detalles del Producto</h2>
                <div className='detalle-producto'>
                    <img src={detalle.img} alt={detalle.name} />
                <div className='detalle-texto' >
                    <p className='descripcion' >{detalle.description} </p>
                    <p className='precio' >${detalle.price} </p>
                </div>
                </div>
        </div>
    )
}

export default ItemDetail