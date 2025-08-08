import { createTheme, MantineProvider } from "@mantine/core";
import "./App.css";
import "@mantine/core/styles.css";
import '@mantine/notifications/styles.css';
import Homepage from "./pages/Homepage";
import { BrowserRouter, Route, Routes } from "react-router";
import "@mantine/carousel/styles.css";
import Header from "./Header/Header";
import Footer from "./footer/Footer";
import FindBuddy from "./pages/FindBuddy";
import Signup from "./pages/Signup";
import { Notifications } from "@mantine/notifications";

function App() {
  const theme = createTheme({
    colors: {
      mineshaft: [
        "#f6f6f6",
        "#e7e7e7",
        "#d1d1d1",
        "#b0b0b0",
        "#888888",
        "#6d6d6d",
        "#5d5d5d",
        "#4f4f4f",
        "#454545",
        "#3d3d3d",
        "#2d2d2d2e",
      ],
      brightsun: [
        "#fffbeb",
        "#fff3c6",
        "#ffe588",
        "#ffd149",
        "#ffbd20",
        "#f99b07",
        "#dd7302",
        "#b75006",
        "#943c0c",
        "#7a330d",
        "#461902",
      ],
    },
    primaryColor: "brightsun",
    primaryShade: 4,
    fontFamily: "poppins",
  });

  return (
    <MantineProvider defaultColorScheme="dark" theme={theme}>
      <Notifications position="top-center" zIndex={1000} />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="find-buddy" element={<FindBuddy />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Signup />} />
          <Route path="homepage" element={<Homepage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
