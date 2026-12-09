import { Button, Modal, Spinner } from "react-bootstrap"

const ModalReview = ({
    showModal, IsModalOpen, isLoading,
}) => {
    return <Modal show={showModal} onHide={() => IsModalOpen(false)}>
        {isLoading && <Spinner></Spinner>}
        <Modal.Header closeButton>
            <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>

        </Modal.Body>
        <Modal.Footer>
            <Button variant="secondary" onClick={() => IsModalOpen(false)}>
                Close
            </Button>

        </Modal.Footer>
    </Modal>
}

export default ModalReview