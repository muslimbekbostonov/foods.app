import Layout from './components/Layout';
import Home from './pages/Home';

function App() {
  return (
    <Layout>
      {({ onAddToCart }) => (
        <Home onAddToCart={onAddToCart} />
      )}
    </Layout>
  );
}

export default App;