import { Link, Outlet } from "react-router-dom";

export function Layout() {
	return (
		<div className="layout">
			<header className="site-header">
				<Link className="site-header__brand" to="/">
					Битва шаманов
				</Link>
				<nav className="site-header__nav" aria-label="Разделы">
					<Link to="/">Участники</Link>
					<Link to="/vote">Голосование</Link>
					<Link to="/pranks">Шаманские приколы</Link>
				</nav>
			</header>
			<main className="site-main">
				<Outlet />
			</main>
		</div>
	);
}
