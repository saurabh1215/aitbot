import { Outlet } from "react-router-dom";
import { ThemeContext } from "./theme/ThemeContext";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { getThemePallete } from "./theme/ThemePallete";
import { Grid, Box } from "@mui/material";

function App() {
  const [mode, setMode] = useState(localStorage.getItem("theme") || "light");
  const [chat, setChat] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // create theme
  const theme = React.useMemo(() => createTheme(getThemePallete(mode)), [mode]);

  // save theme mode in localstorage
  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Grid
          container
          sx={{
            height: "100vh",
            background:
              "linear-gradient(rgba(215, 199, 244, 0.2), rgba(151, 133, 186, 0.2))",
          }}
        >
          {/* Sidebar */}
          <Grid
            item
            xs={12} // full width on mobile
            md={3} // takes 3/12 (25%) on desktop
            sx={{
              bgcolor: "primary.light",
              "@media (max-width:800px)": {
                position: "fixed",
                width: "70%",
                transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
                transition: "transform 400ms ease",
                height: "100vh",
              },
            }}
            height="100vh"
            zIndex={{ xs: 1200, md: 1 }}
            boxShadow={{ xs: menuOpen ? 10 : 0, md: 0 }}
          >
            <Sidebar setChat={setChat} closeMenu={() => setMenuOpen(false)} />
          </Grid>

          {/* Main Chat Page */}
          <Grid
            item
            xs={12} // full width on mobile
            md={6} // remaining space on desktop
            sx={{
              ml: { xs: 0, md: 0 },
              height: "100vh",
              overflow: "hidden",
            }}
          >
            <Outlet
              context={{ chat, setChat, handleMobileMenu: setMenuOpen }}
            />
          </Grid>
        </Grid>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;
