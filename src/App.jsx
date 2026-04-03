import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./layout/Layout";
import { CharacterPage } from "./pages/CharacterPage";
import { ShamanPranksPage } from "./pages/ShamanPranksPage";
import { VotePage } from "./pages/VotePage";
import { Home } from "./pages/Home";
import "./App.css";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="character/:id" element={<CharacterPage />} />
					<Route path="vote" element={<VotePage />} />
					<Route path="pranks" element={<ShamanPranksPage />} />
					<Route path="event" element={<Navigate to="/vote" replace />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
