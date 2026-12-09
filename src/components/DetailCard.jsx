import { Component } from "react"
import { Alert, Button, Form } from "react-bootstrap"

class DetailCard extends Component{

    render(){
        const {
            review, newReviewForm, deleteReview, isLoading,
            newReview, newReviewError, takeReviewInputValue
        } = this.props
     return (
        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 70px)' }}>
            <h4>Recensioni</h4>

            {/* Zona scroll BARRATA per la lista recensioni */}
            <div style={{ overflowY: 'auto', flex: 1, minHeight: 0 }}>
                {review.map(r => {
                    return <div key={r._id}>
                        <h4>{r.comment}</h4>
                        <p>{r.rate}</p>
                        <p>{r.author}</p>
                        <Button onClick={() => deleteReview(r)}>Elimina</Button>
                        <hr />
                    </div>
                })}
            </div>

            {/* Il form resta SEMPRE visibile, fuori dalla zona scroll */}
            <Form onSubmit={newReview}>
                    <h4>Scrivi una recensione</h4>
                    <Form.Group className="mb-3" controlId="reviewComment">
                        <Form.Label>Commento</Form.Label>
                        <Form.Control as="textarea" name="comment" value={newReviewForm.comment}
                            onChange={takeReviewInputValue} disabled={isLoading} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="reviewRate">
                        <Form.Label>Voto da 1 a 5</Form.Label>
                        <Form.Control type="number" name="rate" min={1} max={5} step={1} value={newReviewForm.rate}
                            onChange={takeReviewInputValue} disabled={isLoading} required />
                    </Form.Group>
                    {newReviewError && <Alert variant="danger">{newReviewError}</Alert>}
                    <Button type="submit" disabled={isLoading}>Invia recensione</Button>
            </Form>
        </div>
     )
    }
}
   


export default DetailCard