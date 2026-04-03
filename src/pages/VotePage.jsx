import { Link } from "react-router-dom";
import { VoteRevealCard } from "../components/VoteRevealCard";
import logoImg from "../assets/logo.png";

export function VotePage() {
	return (
		<div className="page vote-page">
			<Link className="back-link" to="/">
				← На главную
			</Link>
			<img className="vote-page__logo" src={logoImg} alt="" />
			<h1 className="vote-page__title">Голосование</h1>
			<p className="vote-page__cta">ГОЛОСУЙ В НАШЕЙ ГРУППЕ В ТГ</p>
			<VoteRevealCard />
		</div>
	);
}
