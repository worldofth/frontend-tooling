import { Subject } from 'rxjs'
import { postFormData } from '../../02-tools'
// import { modalController } from '../modal'

const Controller = {
    el: null,
    inputs: [],
    errorMessageEl: null,

    inputKeys: [],
    isFormDirty: false,
    action: '',
    validationUrl: '',

    onErrorEvent: null,
    onSucccessEvent: null,

    onError: null,
    onSucccess: null,

    buttons: null,

    init,
    resetForm
}

export function FormController(selector, onSucccess, onError, context = document) {
    const Obj = Object.create(Controller)
    Obj.init(selector, onSucccess, onError, context)
    return Obj
}

function init(selector, onSucccess, onError, context) {
    if (typeof selector === 'string') {
        this.el = document.querySelector(selector)
    } else {
        this.el = selector
    }

    if (!this.el) {
        return
    }

    this.errorMessageEl = this.el.querySelector('.js-form-errors')

    this.action = this.el.action
    this.validationUrl = this.el.dataset.validation

    this.onErrorEvent = new Subject()
    this.onSucccessEvent = new Subject()

    this.onError = onError || handleError
    this.onSucccess = onSucccess || handleReturn
    this.onError = this.onError.bind(this)
    this.onSucccess = this.onSucccess.bind(this)
    this.resetForm = this.resetForm.bind(this)

    this.onErrorEvent.subscribe(this.onError)
    this.onSucccessEvent.subscribe(this.onSucccess)

    this.buttons = this.el.querySelectorAll('button:not([type]), button[type="submit"]')

    this.el.addEventListener('submit', handleSubmit.bind(this))

    resetForm.call(this)
}

function handleSubmit(evt) {
    evt.preventDefault()
    const formData = new FormData(this.el)
    let action = this.action
    if (this.validationUrl) {
        action = this.validationUrl
    }

    this.buttons.forEach((button) => {
        button.disabled = true
    })

    postFormData(action, formData)
        .then((data) => JSON.parse(data))
        .then((data) => {
            this.buttons.forEach((button) => {
                button.disabled = false
            })
            this.onSucccessEvent.next({ data, formData })
        })
        .catch((data) => {
            if (!data) {
                data = {
                    success: false,
                    message: 'Failed to connect to the server, please check you are online',
                    data: {}
                }
            } else {
                data = JSON.parse(data)
            }

            this.buttons.forEach((button) => {
                button.disabled = false
            })

            this.onSucccessEvent.next({ data, formData })
        })
}

// function handleSubmit(evt) {
//     evt.preventDefault()

//     const formData = new FormData(this.el)

//     //     // post(this.action, formData)
//     //     //     .then(data => JSON.parse(data))
//     //     //     .then(data => {
//     //     //         this.onSucccessEvent.next({ data, formData })
//     //     //     })
//     //     //     .catch(err => {
//     //     //         this.onErrorEvent.next(err)
//     //     //     })

//     //     // const testSuccessData = {
//     //     //     success: true,
//     //     //     message:
//     //     //         'Duis odio est maximus id elementum quisndimentum et torrabitur dignissim non diam aliqueed aliquam elit vitae volutpat auctor. ',
//     //     //     data: []
//     //     // }
//     //     // this.onSucccessEvent.next({ data: testSuccessData, formData })

//     // const testErrorData = {
//     //     success: false,
//     //     message: 'you done fucked up',
//     //     data: {
//     //         fName: { message: 'First name is required', detailedMessage: 'First name is required' },
//     //         email: { message: 'email is required', detailedMessage: 'email is required' },
//     //         comment: {
//     //             message: 'comment is required',
//     //             detailedMessage: 'comment is required'
//     //         },
//     //         select: { message: 'select is required', detailedMessage: 'select is required' }
//     //     }
//     // }

//     const trackError = {
//         success: false,
//         showError: true,
//         data: {
//             test: {
//                 message: 'comment is required',
//                 detailedMessage: 'comment is required'
//             }
//         }
//     }
//     this.onSucccessEvent.next({ data: trackError, formData })
// }

export function handleReturn({ data }, resetForm = true) {
    if (!data) {
        return
    }

    if (resetForm) {
        resetForm.call(this)
    }

    if (data.success) {
        // backend redirect to thankyou page
        if (resetForm) {
            clearForm.call(this)
        }

        // if we have a valiation url, we want to submit the form if successful
        if (this.validationUrl) {
            this.el.submit()
        }
        return
    }

    if (!this.inputs.length) {
        this.inputs = this.el.querySelectorAll('[name]')
        this.inputs = Array.from(this.inputs)
        this.inputs = this.inputs.reduce((acc, input) => {
            const name = input.name.replace(/\[\]/, '')
            if (acc[name]) {
                return acc
            }

            acc[name] = input
            return acc
        }, {})

        this.inputKeys = Object.keys(this.inputs).map((el) => el.replace(/\[\]/, ''))
    }

    const errorKeys = Object.keys(data.data)

    if (data.message && this.errorMessageEl) {
        let html = ''
        if (data.accessibleMessage) {
            html += `<h3 class="u-visually-hidden">${data.accessibleMessage}</h3>`
        }
        if (data.message) {
            html += `<p aria-hidden="true"><strong>${data.message}</strong></p>`
        }
        if (errorKeys.length) {
            html += '<ul data-unstyled>'
            for (let i = 0; i < errorKeys.length; i++) {
                let errorMessage = data.data[errorKeys[i]]['detailedMessage']

                if (errorMessage) {
                    html += `<li><p><a href="#${errorKeys[i]}">${errorMessage}</a></p></li>`
                }
            }
            html += '</ul>'
        }

        this.errorMessageEl.innerHTML = html
        this.errorMessageEl.dataset.active = true
        this.errorMessageEl.setAttribute('role', 'alert')
    }

    errorKeys.forEach((key) => {
        if (!~this.inputKeys.indexOf(key)) {
            return
        }

        const el = this.inputs[key]

        let group
        let wrapper
        let label

        const formGroupEl = el.closest('.c-form__group')
        if (formGroupEl) {
            group = formGroupEl
            const inputWrap = formGroupEl.querySelector('.c-form__input')

            label = formGroupEl.querySelector('label')

            if (inputWrap) {
                wrapper = inputWrap
            }
        } else {
            const inputBtn = el.closest('.u-input-btn')

            if (inputBtn) {
                group = inputBtn
                wrapper = inputBtn
                label = inputBtn.querySelector('label')
            }
        }

        if (!wrapper) {
            return
        }

        label.setAttribute('aria-label', 'Error: ' + label.innerText)

        const div = document.createElement('div')
        div.classList.add('c-form__message')
        div.id = key + '_error'
        div.innerHTML = `<p>${data.data[key]['message']}</p>`

        el.setAttribute('aria-describedby', key + '_error')

        wrapper.appendChild(div)
        group.dataset.error = true
    })
}

function handleError() {
    handleReturn.call({
        success: false,
        msg: 'There was an issue connecting to the server, please try again.',
        fields: {}
    })
}

function resetForm() {
    this.isFormDirty = false

    if (this.errorMessageEl) {
        this.errorMessageEl.removeAttribute('role')
        this.errorMessageEl.removeAttribute('data-active')
        this.errorMessageEl.innerHTML = ''
    }
    this.inputKeys.forEach((key) => {
        const el = this.inputs[key]

        let wrapper
        let label

        const formGroupEl = el.closest('.c-form__group')
        if (formGroupEl) {
            const inputWrap = formGroupEl.querySelector('.c-form__input')

            label = formGroupEl.querySelector('label')

            if (inputWrap) {
                wrapper = inputWrap
            }
        } else {
            const inputBtn = el.closest('.u-input-btn')

            if (inputBtn) {
                wrapper = inputBtn
                label = inputBtn.querySelector('label')
            }
        }

        if (!wrapper) {
            return
        }

        label.removeAttribute('aria-label')

        const message = wrapper.querySelector('.c-form__message')
        if (message) {
            message.remove()
        }

        el.removeAttribute('aria-describedby')
        wrapper.removeAttribute('data-error')
    })
}

function clearForm() {
    this.el.reset()
}
