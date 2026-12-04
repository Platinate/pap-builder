import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import "./App.css";
import QuoteJourneyPage from "../components/pages/QuoteJourneyPage";
import darkTheme from "../theme";

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <QuoteJourneyPage />
    </ThemeProvider>
  );
}

export default App;
