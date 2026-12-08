import { renderToString } from 'react-dom/server';
import { HomePage } from './home/HomePage.jsx';

export function render() {
  return renderToString(<HomePage />);
}
