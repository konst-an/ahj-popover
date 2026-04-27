export default class Popover {
    constructor(element, title, text) {
        this.element = element;
        this.title = title;
        this.text = text;

        this.popoverEl = null;

        this.onClick = this.onClick.bind(this);
    }

    init() {
        this.element.addEventListener('click', this.onClick);
    }

    onClick() {
        if (this.popoverEl) {
        this.removePopover();
        } else {
        this.showPopover();
        }
    }

    showPopover() {
        const popover = document.createElement('div');
        popover.classList.add('popover');

        popover.innerHTML = `
        <div class="popover-title">${this.title}</div>
        <div class="popover-body">${this.text}</div>
        `;

        document.body.appendChild(popover);

        const rect = this.element.getBoundingClientRect();

        const left = rect.left + (rect.width - popover.offsetWidth) / 2;
        const top = rect.top - popover.offsetHeight - 10;

        popover.style.left = `${left}px`;
        popover.style.top = `${top}px`;

        this.popoverEl = popover;
    }

    removePopover() {
        this.popoverEl.remove();
        this.popoverEl = null;
    }
}