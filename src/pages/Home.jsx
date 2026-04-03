import { CharacterCard } from "../components/CharacterCard";
import { characters } from "../data";
import heroImg from "../assets/hero.png";

export function Home() {
	return (
		<div className="page home">
			<header className="page-hero">
				<img className="page-hero__image" src={heroImg} alt="" />
				<h1 className="page-hero__title">Битва шаманов</h1>
			</header>
			<section
				className="character-grid home__cards"
				aria-label="Участники"
			>
				{characters.map((c) => (
					<CharacterCard key={c.id} character={c} />
				))}
			</section>
		</div>
	);
}
