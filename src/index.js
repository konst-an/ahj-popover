import './style.css';
import Popover from './popover';

const btn = document.getElementById('btn');

const popover = new Popover(
  btn,
  'Popover title',
  'And here’s some amazing content. It’s very engaging. Right?'
);

popover.init();