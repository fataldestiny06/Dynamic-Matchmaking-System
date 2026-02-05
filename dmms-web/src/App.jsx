import { useState, useCallback } from 'react';
import Layout from './components/Layout';
import Intro from './components/Intro';
import Dashboard from './components/Dashboard';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <Layout>
      {!started ? (
        <Intro onStart={() => setStarted(true)} />
      ) : (
        <Dashboard onBack={() => setStarted(false)} />
      )}
    </Layout>
  );
}

export default App;
