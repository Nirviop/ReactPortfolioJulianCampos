import { BrowserRouter, Route, Routes } from "react-router-dom";
import  HomePage  from "../pages/HomePage";
import { CalculatorPage } from "../pages/CalculatorPage";
import NotesPage  from "../pages/NotesPage";

export const MyRoutes = () => (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<HomePage/>}></Route>
        <Route path="/calculator" element={<CalculatorPage/>}></Route>
        <Route path="/notes" element={<NotesPage/>}></Route>
    </Routes>
    </BrowserRouter>
    );
