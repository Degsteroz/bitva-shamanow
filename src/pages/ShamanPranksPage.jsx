import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const PRANKS = [
	"Спросить духа",
	"Открыть третий глаз",
	"Получить дар от предков",
	"Голос с того света",
	"Звонок другу. На тот свет",
];

const N = PRANKS.length;

function randomIndex() {
	return Math.floor(Math.random() * N);
}

/** Пауза перед следующим шагом: сначала короткие, к концу длиннее (ease-out). */
function stepDelay(step, totalSteps) {
	const t = step / Math.max(totalSteps - 1, 1);
	const eased = 1 - (1 - t) ** 3;
	return 36 + eased * 290;
}

function buildSequence(finalTarget) {
	const len = 14 + Math.floor(Math.random() * 10);
	const seq = [];
	for (let i = 0; i < len - 1; i += 1) {
		seq.push(randomIndex());
	}
	seq.push(finalTarget);
	return seq;
}

export function ShamanPranksPage() {
	const [winnerIndex, setWinnerIndex] = useState(null);
	const [highlightIndex, setHighlightIndex] = useState(null);
	const [isRolling, setIsRolling] = useState(false);
	const stepRef = useRef(0);
	const sequenceRef = useRef([]);
	const finalTargetRef = useRef(0);
	const timeoutRef = useRef(null);

	useEffect(
		() => () => {
			if (timeoutRef.current !== null) {
				clearTimeout(timeoutRef.current);
			}
		},
		[],
	);

	const runStep = useCallback(() => {
		const seq = sequenceRef.current;
		const step = stepRef.current;

		if (step >= seq.length) {
			setWinnerIndex(finalTargetRef.current);
			setHighlightIndex(null);
			setIsRolling(false);
			return;
		}

		setHighlightIndex(seq[step]);

		const isLast = step === seq.length - 1;
		const delay = isLast
			? 380 + Math.floor(Math.random() * 180)
			: stepDelay(step, seq.length);

		stepRef.current = step + 1;
		timeoutRef.current = setTimeout(runStep, delay);
	}, []);

	const roll = useCallback(() => {
		if (timeoutRef.current !== null) {
			clearTimeout(timeoutRef.current);
		}

		const finalTarget = randomIndex();
		finalTargetRef.current = finalTarget;
		sequenceRef.current = buildSequence(finalTarget);
		stepRef.current = 0;
		setWinnerIndex(null);
		setIsRolling(true);

		timeoutRef.current = setTimeout(runStep, 0);
	}, [runStep]);

	return (
		<div className="page prank-page">
			<Link className="back-link" to="/">
				← На главную
			</Link>
			<header className="prank-page__header">
				<h1 className="prank-page__title">Шаманские приколы</h1>
			</header>
			<p className="sr-only" aria-live="polite" aria-atomic="true">
				{winnerIndex !== null ? `Выпало: ${PRANKS[winnerIndex]}` : ""}
			</p>
			<div
				className="prank-page__grid"
				aria-busy={isRolling}
			>
				{PRANKS.map((label, index) => {
					const isWinner = winnerIndex === index;
					const isHighlight =
						isRolling && highlightIndex === index && !isWinner;
					return (
						<div
							key={label}
							className={`prank-card${isWinner ? " prank-card--winner" : ""}${isHighlight ? " prank-card--highlight" : ""}`}
						>
							<p className="prank-card__label">{label}</p>
						</div>
					);
				})}
			</div>
			<div className="prank-page__actions">
				<button
					type="button"
					className="prank-roll"
					onClick={roll}
					disabled={isRolling}
				>
					{isRolling ? "Идёт выбор…" : "Получить прикол"}
				</button>
			</div>
		</div>
	);
}
