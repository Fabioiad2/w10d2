import { Col, Container, Row } from "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"

const RowGriglia = ({
    openReviewModal, showModal, isLoading, review,
    takeInputValue, setFilter, form, filter
}) => {

    const datiFiltrati = [...dati]
        .filter((d) =>
            d.title.toLowerCase().includes(form.ricerca.toLowerCase()) &&
            (form.prezzoMassimo > 0 ? d.price <= Number(form.prezzoMassimo) : true)
        )
        .sort((a, b) => {
            switch (filter) {
                case 'titolo':     return a.title.localeCompare(b.title)
                case 'crescente':  return a.price - b.price
                case 'decrescente':return b.price - a.price
                default:           return 0
            }
        })

    return (
        <Container fluid>
            <RowFiltri takeInputValue={takeInputValue} filter={setFilter} obj={{ form, filter }} />
            <p className="my-4">{datiFiltrati.length} Libri</p>
            {datiFiltrati.length === 0 && <h4>Non ci sono Libri</h4>}
            <Row>
                {datiFiltrati.map(d => (
                    <Col key={d.asin} className="my-3" sm={12} md={6} lg={3}>
                        <CardLibri
                            obj={d}
                            selectBook={openReviewModal}
                            showModal={showModal}
                            isLoading={isLoading}
                            review={review}
                            datiFiltrati={datiFiltrati}
                        />
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default RowGriglia