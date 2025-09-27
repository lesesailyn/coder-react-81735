import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

const Item = ({prod}) => {
    console.log(prod )
    return (
        <div className='card'>
            <Card>
                <Card.Img variant="top" src={prod.img} alt={prod.name}  />
                <Card.Body>
                    <Card.Title>{prod.name}</Card.Title>
                    <Card.Text>${prod.price}</Card.Text>
                    <Link className='btn btn-dark' to={'/item/'+prod.id} >Ver más</Link>
                </Card.Body>
            </Card>
        </div>
    )
}
export default Item
