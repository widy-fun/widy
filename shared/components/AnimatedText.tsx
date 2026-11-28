import { TextAnimation, TextAnimationVariant } from "@widy/sdk";
import {
	motion,
	type TargetAndTransition,
	type Transition,
} from "motion/react";

type Preset = { animate: TargetAndTransition; transition: Transition };

const loop = (duration: number, extra: Transition = {}): Transition => ({
	duration,
	repeat: Number.POSITIVE_INFINITY,
	ease: "easeInOut",
	...extra,
});

const SHADOW = "2px 2px 2px #000";

const presets: Record<Exclude<TextAnimation, TextAnimation.No>, Preset> = {
	Bounce: { animate: { y: ["0em", "-0.35em", "0em"] }, transition: loop(0.8) },
	Pulse: { animate: { scale: [1, 1.12, 1] }, transition: loop(1) },
	Shake: {
		animate: { x: ["0em", "-0.1em", "0.1em", "-0.1em", "0.1em", "0em"] },
		transition: loop(0.5, { repeatDelay: 1 }),
	},
	Swing: { animate: { rotate: [0, 10, 0, -10, 0] }, transition: loop(1.5) },
	Wiggle: {
		animate: { rotate: [0, -6, 6, -6, 6, 0] },
		transition: loop(0.5, { repeatDelay: 1 }),
	},
	Float: { animate: { y: ["0em", "-0.15em", "0em"] }, transition: loop(3) },
	Jelly: {
		animate: {
			scaleX: [1, 1.25, 0.75, 1.15, 1],
			scaleY: [1, 0.75, 1.25, 0.85, 1],
		},
		transition: loop(1, { repeatDelay: 0.5 }),
	},
	Flip: {
		animate: { rotateY: [0, 360] },
		transition: loop(1.2, { repeatDelay: 1 }),
	},
	Spin: {
		animate: { rotate: [0, 360] },
		transition: loop(2, { ease: "linear" }),
	},
	Blink: { animate: { opacity: [1, 0.2, 1] }, transition: loop(1) },
	Glow: {
		animate: {
			textShadow: [
				`${SHADOW}, 0px 0px 0px #fff`,
				`${SHADOW}, 0px 0px 14px #fff`,
				`${SHADOW}, 0px 0px 0px #fff`,
			],
		},
		transition: loop(1.5),
	},
	Rainbow: {
		animate: {
			color: ["#ff3b30", "#ffcc00", "#34c759", "#007aff", "#af52de", "#ff3b30"],
		},
		transition: loop(3, { ease: "linear" }),
	},
	Heartbeat: {
		animate: { scale: [1, 1.2, 1, 1.2, 1] },
		transition: loop(1, { repeatDelay: 0.6 }),
	},
	Tada: {
		animate: {
			scale: [1, 0.9, 1.1, 1.1, 1.1, 1],
			rotate: [0, -4, 4, -4, 4, 0],
		},
		transition: loop(1, { repeatDelay: 1 }),
	},
};

const segmenter = new Intl.Segmenter();

const toLetters = (word: string) =>
	Array.from(segmenter.segment(word), (s) => s.segment);

const STAGGER = 0.08;

const AnimatedText = ({
	text,
	animation,
	variant,
}: {
	text: string;
	animation: TextAnimation;
	variant: TextAnimationVariant;
}) => {
	if (animation === TextAnimation.No) return <>{text}</>;

	const { animate, transition } = presets[animation];

	const renderPart = (content: string, key: string, delay = 0) => (
		<motion.span
			key={`${animation}-${variant}-${key}`}
			animate={animate}
			transition={{ ...transition, delay }}
			style={{
				display: "inline-block",
				whiteSpace: "pre-wrap",
				textDecoration: "inherit",
				transformOrigin:
					animation === TextAnimation.Swing ? "top center" : "center",
			}}
		>
			{content}
		</motion.span>
	);

	if (variant === TextAnimationVariant.AllText) return renderPart(text, "all");

	let index = 0;

	return (
		<span role="img" aria-label={text} style={{ textDecoration: "inherit" }}>
			{text.split(/(\s+)/).map((word, wordIndex) => {
				if (/^\s*$/.test(word)) return word;

				return (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
						key={wordIndex}
						aria-hidden
						style={{
							display: "inline-block",
							whiteSpace: "nowrap",
							textDecoration: "inherit",
						}}
					>
						{toLetters(word).map((letter, letterIndex) => {
							const delay =
								variant === TextAnimationVariant.LetterByLetterInTurn
									? index++ * STAGGER
									: 0;
							return renderPart(letter, `${wordIndex}-${letterIndex}`, delay);
						})}
					</span>
				);
			})}
		</span>
	);
};

export default AnimatedText;
