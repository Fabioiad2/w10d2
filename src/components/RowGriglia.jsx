import { Col, Container, Row, Spinner } from
    "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
class RowGriglia extends Component {


    render() {
        const { openReviewModal, showModal, isLoading, review, takeInputValue, setFilter, stato: { form, filter } } = this.props
        let datiFiltrati = [...dati]
        datiFiltrati = datiFiltrati.filter((d) =>
            d.title.toLowerCase().includes(form.ricerca.toLowerCase()) &&
            (form.prezzoMassimo > 0
                ? d.price <= Number(form.prezzoMassimo)
                : true)
        )

        switch (filter) {
            case 'titolo': datiFiltrati.sort((a, b) => a.title.localeCompare(b.title))
                break
            case 'crescente': datiFiltrati.sort((a, b) => a.price - b.price)
                break
            case 'decrescente': datiFiltrati.sort((a, b) => b.price - a.price)
                break
        }
        return <Container fluid>
            <RowFiltri takeInputValue={takeInputValue} filter={setFilter} obj={{ form, filter }} />
            <p className="my-4">{datiFiltrati.length} Libri</p>
            {datiFiltrati.length <= 0 && <h4>Non ci sono Libri</h4>}
            <Row>
                {datiFiltrati.map(d => (
                    <Col key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                        <CardLibri obj={d} selectBook={openReviewModal} showModal={showModal} isLoading={isLoading} review={review} datiFiltrati={datiFiltrati} />
                    </Col>
                ))}
            </Row>
        </Container>
    }
}
export default RowGriglia
