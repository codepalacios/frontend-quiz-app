import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { QuizProvider } from "./context/QuizContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <QuizProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quiz/:id" element={<Quiz />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </Layout>
        </QuizProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
