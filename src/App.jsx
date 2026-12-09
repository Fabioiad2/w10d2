import './App.css'
import Hero from './components/Hero'
import Footer from './components/Footer'
import NavigationBar from './components/NavigationBar'
import RowGriglia from './components/RowGriglia'
import { useState } from 'react'
import DetailCard from './components/DetailCard'
import { COMMENTS_URL, authHeaders } from './config'
import { Col, Container, Row } from 'react-bootstrap'

const App = () => {
    const [filter, setFiltro] = useState('')
    const [form, setForm] = useState({
        ricerca: '',
        prezzoMassimo: ''
    })
    const [newReviewForm, setNewReviewForm] = useState({
        comment: '',
        rate: '',
        elementId: ''
    })
    const [newReviewError, setNewReviewError] = useState('')
    const [review, setReview] = useState([])

    const [showModal, setShowModal] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const setFilter = (parametro) => {
        setFiltro(parametro)
    }

    const TakeInputValue = (e) => {
        const { name, value } = e.target
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const TakeReviewInputValue = (e) => {
        const { name, value } = e.target
        setNewReviewForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const takePost = async (bookid) => {
        try {
            setIsLoading(true)
            const response = await fetch(`${COMMENTS_URL}${bookid}`, {
                headers: authHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            const posts = await response.json()
            setReview(posts)
        } catch (err) {
            console.log(err)
        } finally {
            setIsLoading(false)
        }
    }

    const NewReview = async (e) => {
        e.preventDefault()
        const { comment, rate, elementId } = newReviewForm
        const voto = Number(rate)

        if (isLoading || !elementId) return
        if (!comment.trim() || !Number.isInteger(voto) || voto < 1 || voto > 5) {
            setNewReviewError('Inserisci un commento e un voto da 1 a 5.')
            return
        }

        try {
            setIsLoading(true)
            setNewReviewError('')
            const response = await fetch(COMMENTS_URL, {
                method: 'POST',
                headers: { ...authHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ comment: comment.trim(), rate: voto, elementId })
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            setNewReviewForm(prev => ({ ...prev, comment: '', rate: '' }))
            await takePost(elementId)
        } catch (err) {
            console.error(err)
            setNewReviewError('Impossibile salvare la recensione. Riprova.')
        } finally {
            setIsLoading(false)
        }
    }

    const IsModalOpen = (choice) => {
        setShowModal(choice)
    }

    const OpenReviewModal = (bookid) => {
        setNewReviewForm({ comment: '', rate: '', elementId: bookid })
        setNewReviewError('')
        setReview([])
        takePost(bookid)
        IsModalOpen(true)
    }

    const DeleteReview = async (obj) => {
        try {
            const response = await fetch(`${COMMENTS_URL}${obj._id}`, {
                method: 'DELETE',
                headers: authHeaders()
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            await takePost(obj.elementId)
        } catch (error) {
            console.error(error)
        }
    }

    return <>
        <NavigationBar />
        <Hero />
        <Container fluid>
            <Row>
                <Col sm={12} md={8}>
                    <RowGriglia
                        openReviewModal={OpenReviewModal}
                        review={review}
                        isLoading={isLoading}
                        showModal={showModal}
                        takeInputValue={TakeInputValue}
                        setFilter={setFilter}
                        form={form}
                        filter={filter}
                    />
                </Col>
                <Col sm={12} md={4}>
                    <div className="sticky-top">
                        <DetailCard
                            deleteReview={DeleteReview}
                            review={review}
                            isLoading={isLoading}
                            showModal={showModal}
                            IsModalOpen={IsModalOpen}
                            newReviewForm={newReviewForm}
                            newReview={NewReview}
                            newReviewError={newReviewError}
                            takeReviewInputValue={TakeReviewInputValue}
                        />
                    </div>
                </Col>
            </Row>
        </Container>
        <Footer />
    </>
}

export default App