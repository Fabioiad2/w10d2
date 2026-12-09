import { Button, Card, CardBody, CardText, CardTitle, Col, Modal, Spinner } from "react-bootstrap"

const CardLibri = ({selectBook, review,obj}) => {
    return <Card className={`w-100 ${review?.[0]?.elementId === obj.asin ? 'cardFocus' : ''}`} onClick={() => selectBook(obj.asin)}>
                    <Card.Img variant="top" className="w-100" src={obj.img} />
                    <CardBody className="p-4">
                        <CardTitle>{obj.title}</CardTitle>
                        <CardText>{obj.price}</CardText>
                    </CardBody>
                </Card>
    
}
export default CardLibri