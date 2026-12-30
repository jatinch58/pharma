import { Routes, Route, Navigate } from "react-router-dom";
import { THEMES } from "./themes/index.js";
import Picker from "./shared/Picker.jsx";
import ThemeSwitcher from "./shared/ThemeSwitcher.jsx";
import ScrollTop from "./shared/ScrollTop.jsx";

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Picker />} />
        {THEMES.map(({ path, Page }) => <Route key={path} path={`/${path}`} element={<Page />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ThemeSwitcher />
    </>
  );
}
