import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* MUI theme + baseline */
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

/* IDP theme */
import * as idpThemeModule from "@idp-src/ntt-data-mui-theme";

/* pages & components */
import DynamicDashboard from "@idp-pages/DynamicDashboard.jsx";

import { DocumentUpload } from "@idp-pages/DocumentUpload.jsx";
import Register from "@idp-pages/Register.jsx";
import Login from '@idp-pages/Login.jsx';
import DocumentLibrary from "@idp-pages/DocumentLibrary.jsx";
import ChatWithDocuments from "@idp-pages/ChatWithDocuments";
import PolicyGeneration from "@idp-pages/ContractGeneration";
import Compliance from "@idp-pages/compliance"

import Layout from '@idp-src/components/Layout/Layout';
import ProtectedRoute from '@idp-src/components/ProtectedRoute';


import insuranceCfg from "./config/insurance-config.json";
const theme =
  idpThemeModule.nttDataMuiTheme ||
  idpThemeModule.default ||
  createTheme({
    palette: { background: { default: "#0b1116" } },
  });


export default function App() {
  // read directly from JSON
  const { title, navItems, labels, dashboard, upload, generation,library } = insuranceCfg;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login title=  "Insurance Platform"/>} />
          <Route path="/register" element={<Register title="Insurance Platform" />} />

          {/* Protected routes (app proper) */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                {/* Layout receives title, navItems, labels from JSON */}
                <Layout title= "Insurance Platform" navItems={navItems} labels={labels}>
                  {/* nested app routes inside the Layout */}
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <DynamicDashboard
                          config={dashboard}
                        />
                      }
                    />

                    <Route path="upload" element={<DocumentUpload config={upload} />} />

                    <Route path="library" element={<DocumentLibrary config={library} />} />

                    <Route path="chat" element={<ChatWithDocuments />} />

                    <Route path="contracts" element={<PolicyGeneration />} />
                    <Route path="compliance" element={<Compliance />} />
                    {/* fallback for unknown nested paths -> dashboard */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* top-level fallback -> login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}