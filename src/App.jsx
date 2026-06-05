import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from './components/Layout';
import Task1 from './pages/Task1';
import Task2 from './pages/Task2';
import Task3 from './pages/Task3';
import Home from './pages/Home';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/task1" element={<Task1 />} />
                    <Route path="/task2" element={<Task2 />} />
                    <Route path="/task3" element={<Task3 />} />
                </Route>
            </Routes>
        </BrowserRouter >
    );
}