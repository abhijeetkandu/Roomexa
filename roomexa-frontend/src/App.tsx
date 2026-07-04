import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes/AppRouter';
import './index.css'; // For Tailwind if added later, but ensures global styles are loaded

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
