export const modalController = {
    modalContainer: null,
    modals: {},
    buttons: {},
    currentOpenModal: null,
    template: null,
    lastFocus: null,
    openModal: () => {},
    closeModal: () => {},
    addModal: () => {},
    isInitialized: false
}

export function Modals(cb = () => {}) {
    const container = document.querySelector('.js-modal-container')
    if (!container) {
        return
    }

    import('./modal')
        .then((m) => m.setupModals)
        .then((setupModals) => {
            setupModals(container, modalController)
            cb()
        })
}
