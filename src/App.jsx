import { Analytics } from '@vercel/analytics/react';
import HomePage from "./pages/Home";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <HomePage />
      <Analytics />
    </div>
  );
}

export default App;