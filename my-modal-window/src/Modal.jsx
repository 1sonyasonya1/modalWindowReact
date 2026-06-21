import './Modal.css'

export default function Modal({ title, children }) {
    return (
        <div className="modal">
            <div className="modal__header">
                <h2 className="modal__title">{title}</h2>
            </div>
            <div className="modal__content">
                {children}
            </div>
        </div>
    )
}