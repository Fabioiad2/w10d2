import './App.css'
import Hero from './components/Hero'
import Footer from './components/Footer'
import NavigationBar from './components/NavigationBar'
import RowGriglia from './components/RowGriglia'
import { Component } from 'react'
import DetailCard from './components/DetailCard'
import { COMMENTS_URL, authHeaders } from './config'
import { Col, Container, Row } from 'react-bootstrap'

class App extends Component {
      state = {
        filter: '',
        form: {
            ricerca: '',
            prezzoMassimo: ''
        },
        newReviewForm: {
            comment: '',
            rate: '',
            elementId: ''
        },
        newReviewError: '',
        review: [],
        showModal: false,
        isLoading: false
    }
    setFilter = (parametro) => {
        this.setState({ filter: parametro })
    }

  

    takeInputValue = (e) => {
        const { name, value } = e.target
        this.setState((prevState) => ({
            form: {
                ...prevState.form,
                [name]: value
            }
        }
        ))
    }
    takeReviewInputValue = (e) => {
        const { name, value } = e.target
        this.setState(prev => ({
            newReviewForm: {
                ...prev.newReviewForm,
                [name]: value
            }
        }))
    }

    newReview = async (e) => {
        e.preventDefault()
        const { newReviewForm, isLoading } = this.state
        const { comment, rate, elementId } = newReviewForm
        const voto = Number(rate)

        if (isLoading || !elementId) return
        if (!comment.trim() || !Number.isInteger(voto) || voto < 1 || voto > 5) {
            this.setState({ newReviewError: 'Inserisci un commento e un voto da 1 a 5.' })
            return
        }

        try {
            this.setState({ isLoading: true, newReviewError: '' })
            const response = await fetch(COMMENTS_URL, {
                method: 'POST',
                headers: { ...authHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ comment: comment.trim(), rate: voto, elementId })
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            if (this.state.newReviewForm.elementId === elementId) {
                this.setState({ newReviewForm: { comment: '', rate: '', elementId } })
                await this.takePost(elementId)
            }
        } catch (err) {
            console.error(err)
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { newReviewError: 'Impossibile salvare la recensione. Riprova.' }
                : null)
        } finally {
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { isLoading: false }
                : null)
        }
    }

    takePost = async (bookid) => {
        try {
            this.setState(prev => ({ ...prev, isLoading: true }))
            const response = await fetch(`${COMMENTS_URL}${bookid}`, {
                headers: authHeaders(),
            });

            if (!response.ok) {
                throw new Error()
            }

            const posts = await response.json()

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { review: posts }
                : null)
        } catch (err) {
            console.log(err)
        }
        finally {

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { isLoading: false }
                : null)

        }
    }
    IsModalOpen = (choice) => {
        this.setState(prev => ({ ...prev, showModal: choice }))

    }

    openReviewModal = (bookid) => {
        this.setState({
            newReviewForm: { comment: '', rate: '', elementId: bookid },
            newReviewError: '',
            review: []
        })
        this.takePost(bookid)
        this.IsModalOpen(true)
    }



    componentDidMount() {
        this.state.review = []

    }
  

  deleteReview = async (obj) => {
    try {
        const response = await fetch(`${COMMENTS_URL}${obj._id}`, {
            method: 'DELETE',
            headers: authHeaders()
        })

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }

        await this.takePost(obj.elementId)
    } catch (error) {
        console.error(error)
    }
}

  render(){
     return <>
      <NavigationBar/>
      <Hero/>
      <Container fluid>
        <Row>
          <Col sm={12} md={8}>
            <RowGriglia openReviewModal={this.openReviewModal} stato={this.state} review={this.state.review} isLoading={this.state.isLoading} showModal={this.state.showModal} takeInputValue={this.takeInputValue} setFilter={this.setFilter} />
          </Col>
          <Col sm={12} md={4}>
          <div className="sticky-top">
            <DetailCard deleteReview={this.deleteReview} review={this.state.review} isLoading={this.state.isLoading} showModal={this.state.showModal} IsModalOpen={this.IsModalOpen} newReviewForm={this.state.newReviewForm} newReview={this.newReview} newReviewError={this.state.newReviewError} takeReviewInputValue={this.takeReviewInputValue} />
          </div>
          </Col>
        </Row>
      </Container>
      <Footer/>
      </>
  }
}

export default App
