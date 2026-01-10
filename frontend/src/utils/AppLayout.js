import { Box } from "@mui/material";
import Header from "../components/Header";

export default function AppLayout({ children }) {
  return (
    <>
      <Header />

      {/* СВІТЛИЙ ФОН */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#f4f6fb",
        }}
      >
        {children}
      </Box>
    </>
  );
}
