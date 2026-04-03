import { Link, useParams } from "react-router-dom";
import {
	getCharacterById,
	getCharacterDescription,
	getCharacterName,
} from "../data";

export function CharacterPage() {
	const { id } = useParams();
	const character = getCharacterById(id);

	if (!character) {
		return (
			<div className="page character-detail">
				<p>Участник не найден.</p>
				<p>
					<Link to="/">На главную</Link>
				</p>
			</div>
		);
	}

	const name = getCharacterName(character);
	const description = getCharacterDescription(character);

	return (
		<div className="page character-detail">
			<Link className="back-link" to="/">
				← К списку
			</Link>
			<div className="character-detail__layout">
				<div className="character-detail__photo-wrap photo-square-crop">
					<img
						className={
							character.removed
								? "character-detail__photo photo-square-crop__img character-detail__photo--removed"
								: "character-detail__photo photo-square-crop__img"
						}
						src={character.photo}
						alt=""
					/>
					{character.removed && (
						<span className="character-detail__removed-badge">ВЫБЫЛ</span>
					)}
				</div>
				<div className="character-detail__text">
					<h1 className="character-detail__name">{name}</h1>
					<p className="character-detail__role">{character.role}</p>
					<p className="character-detail__description">{description}</p>
				</div>
			</div>
		</div>
	);
}
