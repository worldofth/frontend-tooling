import { fromEvent } from 'rxjs'

// assume this is always used and on
// add in inert for slides https://github.com/WICG/inert

export const Accessibility = {
    name: 'accessibility',
    config: {
        options: {
            liveRegion: true,
            itemName: 'Slide item'
        },
        classes: {
            visuallyHidden: 'u-visually-hidden'
        }
    },
    pluginState: {
        focusinSlider: false
    },
    build: {
        order: 1,
        fnc: build
    },
    setupEvents: {
        order: 0,
        fnc: setupEvents
    },
    subscribeToEvents
}

function subscribeToEvents() {
    this.bus.events.slideChange.subscribe(slideChange.bind(this))
    this.bus.events.transitionEnd.subscribe(transitionEnd.bind(this))
    this.bus.events.disabled.subscribe(disabled.bind(this))
}

function disabled(isDisabled) {
    if (!isDisabled) {
        return
    }

    this.elements.allSlides.forEach((slide) => {
        slide.removeAttribute('aria-hidden')
        slide.removeAttribute('tabindex')
        slide.removeAttribute('focusable')
        slide.inert = false
    })

    if (this.elements.liveRegion) {
        this.elements.liveRegion.remove()
    }
}

function setupEvents() {
    fromEvent(this.elements.container, 'focusin').subscribe(() => {
        if (this.state.isDisabled) {
            return
        }

        if (!this.pluginState['accessibility'].focusinSlider) {
            this.pluginState['accessibility'].focusinSlider = true
            this.bus.triggers.focusIn.next(this)
        }
    })

    fromEvent(document, 'focusin').subscribe((evt) => {
        if (this.state.isDisabled) {
            return
        }

        if (!this.pluginState['accessibility'].focusinSlider) {
            return
        }

        if (!evt.target.closest('.' + this.config.classes.slider)) {
            this.pluginState['accessibility'].focusinSlider = false
            this.bus.triggers.focusOut.next(this)
            this.elements.slides[this.state.currentSlide].removeAttribute('tabindex')
        }
    })
}

function build() {
    this.elements.allSlides.forEach((slide, index) => {
        if (index === this.state.slidePositionOffset) {
            return
        }
        slide.setAttribute('aria-hidden', true)
        slide.setAttribute('tabindex', '-1')
        slide.setAttribute('focusable', false)
        slide.inert = true
    })

    if (this.config.options.liveRegion) {
        const liveRegion = document.createElement('div')
        liveRegion.setAttribute('aria-live', 'polite')
        liveRegion.setAttribute('aria-atomic', 'true')
        liveRegion.classList.add(this.config.classes.visuallyHidden)
        this.elements.container.insertBefore(liveRegion, this.elements.viewport)
        this.elements.liveRegion = liveRegion
    } else if (this.elements.liveRegion) {
        this.elements.liveRegion.remove()
    }
}

function slideChange() {
    if (this.state.isDisabled) {
        return
    }

    if (this.config.options.liveRegion) {
        if (this.state.slideChangeTrigger === 'autoplay') {
            this.elements.liveRegion.removeAttribute('aria-live')
            this.elements.liveRegion.removeAttribute('aria-atomic')
        } else {
            this.elements.liveRegion.setAttribute('aria-live', 'polite')
            this.elements.liveRegion.setAttribute('aria-atomic', 'true')
        }

        this.elements.liveRegion.textContent =
            this.config.options.itemName +
            ' ' +
            (this.state.currentSlide + 1) +
            ' of ' +
            this.state.slideCount
    }
}

function transitionEnd() {
    this.elements.slides[this.state.previousSlide].inert = true
    this.elements.slides[this.state.currentSlide].inert = false
    this.elements.slides[this.state.previousSlide].setAttribute('aria-hidden', true)
    this.elements.slides[this.state.previousSlide].setAttribute('tabindex', '-1')
    this.elements.slides[this.state.previousSlide].setAttribute('focusable', false)
    this.elements.slides[this.state.currentSlide].removeAttribute('focusable')
    this.elements.slides[this.state.currentSlide].removeAttribute('aria-hidden')

    if (['autoplay', 'navFor'].includes(this.state.slideChangeTrigger)) {
        return
    }

    this.elements.slides[this.state.currentSlide].focus()
}
