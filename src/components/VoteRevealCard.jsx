import { useState } from "react";
import {
	getCharacterById,
	getCharacterName,
	PHOTO_PLACEHOLDER,
	votePageEliminatedId,
} from "../data";

export function VoteRevealCard() {
	const [flipped, setFlipped] = useState(false);
	const character = getCharacterById(votePageEliminatedId);

	if (!character) {
		return null;
	}

	const name = getCharacterName(character);

	return (
		<div className="vote-reveal">
			<button
				type="button"
				className={`vote-reveal__flip${flipped ? " vote-reveal__flip--open" : ""}`}
				onClick={() => setFlipped((v) => !v)}
				aria-expanded={flipped}
				aria-label={
					flipped
						? "Свернуть карточку"
						: "Раскрыть карточку выбывшего"
				}
			>
				<span className="vote-reveal__flip-inner">
					<span className="vote-reveal__face vote-reveal__face--front">
						<span className="photo-square-crop vote-reveal__crop">
							<img
								className="character-card__photo photo-square-crop__img"
								src={PHOTO_PLACEHOLDER}
								alt=""
							/>
						</span>
						<span className="vote-reveal__tap">Выбывает...</span>
					</span>
					<span className="vote-reveal__face vote-reveal__face--back">
						<span className="vote-reveal__mini character-card character-card--removed">
							<span className="photo-square-crop">
								<img
									className="character-card__photo photo-square-crop__img"
									src={character.photo}
									alt=""
								/>
								<span
									className="character-card__removed-overlay"
									aria-hidden
								/>
								<span className="character-card__removed-label">ВЫБЫЛ</span>
							</span>
							<span className="character-card__name">{name}</span>
						</span>
					</span>
				</span>
			</button>
		</div>
	);
}
