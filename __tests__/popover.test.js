import Popover from '../src/popover';

document.body.innerHTML = `<button id="btn">Click</button>`;

test('popover appears on click', () => {
    const btn = document.getElementById('btn');

    const popover = new Popover(btn, 'Title', 'Text');
    popover.init();

    btn.click();

    const pop = document.querySelector('.popover');

    expect(pop).not.toBeNull();
    expect(pop.textContent).toContain('Title');
    expect(pop.textContent).toContain('Text');
});