import { Link } from "react-router-dom";
import { getCharacterName } from "../data";

export function CharacterCard({ character }) {
	const name = getCharacterName(character);
	const removed = character.removed;

	return (
		<Link
			className={`character-card${removed ? " character-card--removed" : ""}`}
			to={`/character/${character.id}`}
		>
			<div className="photo-square-crop">
				<img
					className="character-card__photo photo-square-crop__img"
					src={character.photo}
					alt=""
					loading="lazy"
				/>
				{removed && (
					<>
						<div className="character-card__removed-overlay" aria-hidden />
						<span className="character-card__removed-label">ВЫБЫЛ</span>
					</>
				)}
			</div>
			<p className="character-card__name">{name}</p>
		</Link>
	);
}
