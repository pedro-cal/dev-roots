"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import type { Question } from "@/types/practice";
import { useQuestionBank } from "@/hooks/useQuestionBank";
import { QuestionCard } from "@/components/dashboard/practice/QuestionCard";
import { QuestionStepper } from "@/components/dashboard/practice/QuestionStepper";
import { Toolbar } from "@/components/dashboard/practice/Toolbar";

export default function Page({ params }: { params: Promise<{ id: string }> }): React.JSX.Element {
	const { id } = React.use(params);
	const { data, loading, error } = useQuestionBank(`/data/${id}.json`);
	const [currentIndex, setCurrentIndex] = React.useState(0);
	const [section, setSection] = React.useState("All");
	const [searchTerm, setSearchTerm] = React.useState("");
	const [hideSeen, setHideSeen] = React.useState(false);
	const [seenAnswers, setSeenAnswers] = React.useState<Set<string>>(new Set());
	const [revealed, setRevealed] = React.useState(false);

	const storageKey = `practice-progress:${id}`;

	React.useEffect(() => {
		const stored = localStorage.getItem(storageKey);
		if (stored) {
			const { seen, lastIndex } = JSON.parse(stored);
			setSeenAnswers(new Set(seen));
			setCurrentIndex(lastIndex || 0);
		}
	}, [storageKey]);

	React.useEffect(() => {
		localStorage.setItem(
			storageKey,
			JSON.stringify({
				seen: Array.from(seenAnswers),
				lastIndex: currentIndex,
			})
		);
	}, [seenAnswers, currentIndex, storageKey]);

	const filteredQuestions = React.useMemo(() => {
		if (!data?.items) return [];
		let filtered = data.items;

		if (section !== "All") {
			filtered = filtered.filter((q) => q.section === section);
		}

		if (searchTerm) {
			filtered = filtered.filter((q) => q.question.toLowerCase().includes(searchTerm.toLowerCase()));
		}

		if (hideSeen) {
			filtered = filtered.filter((q) => !seenAnswers.has(q.id));
		}

		return filtered;
	}, [data, section, searchTerm, hideSeen, seenAnswers]);

	React.useEffect(() => {
		if (currentIndex >= filteredQuestions.length && filteredQuestions.length > 0) {
			setCurrentIndex(0);
		}
	}, [filteredQuestions.length, currentIndex]);

	React.useEffect(() => {
		setRevealed(false);
	}, [currentIndex]);

	React.useEffect(() => {
		const handleKeyPress = (e: KeyboardEvent) => {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

			if (e.key === "j") {
				handleNext();
			} else if (e.key === "k") {
				handlePrevious();
			} else if (e.key === "r") {
				handleToggleReveal();
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => window.removeEventListener("keydown", handleKeyPress);
	}, [currentIndex, filteredQuestions.length, revealed]);

	const handleToggleReveal = () => {
		const currentQuestion = filteredQuestions[currentIndex];
		if (currentQuestion && !revealed) {
			setSeenAnswers((prev) => new Set(prev).add(currentQuestion.id));
		}
		setRevealed(!revealed);
	};

	const handleNext = () => {
		if (currentIndex < filteredQuestions.length - 1) {
			setCurrentIndex(currentIndex + 1);
		}
	};

	const handlePrevious = () => {
		if (currentIndex > 0) {
			setCurrentIndex(currentIndex - 1);
		}
	};

	const handleJumpTo = (index: number) => {
		if (index >= 0 && index < filteredQuestions.length) {
			setCurrentIndex(index);
		}
	};

	if (loading) {
		return (
			<Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
				<CircularProgress />
			</Box>
		);
	}

	if (error || !data) {
		return (
			<Box sx={{ textAlign: "center", py: 4 }}>
				<Typography color="error">{error || "Failed to load questions"}</Typography>
			</Box>
		);
	}

	const currentQuestion = filteredQuestions[currentIndex];

	return (
		<Stack spacing={3}>
			<Typography variant="h4">{data.title}</Typography>

			<Toolbar
				section={section}
				onSectionChange={setSection}
				searchTerm={searchTerm}
				onSearchChange={setSearchTerm}
				hideSeen={hideSeen}
				onHideSeenChange={setHideSeen}
				seenCount={seenAnswers.size}
				totalCount={data.items.length}
			/>

			{filteredQuestions.length === 0 ? (
				<Box sx={{ textAlign: "center", py: 4 }}>
					<Typography color="text.secondary">No questions match your filters</Typography>
				</Box>
			) : (
				<>
					<QuestionCard question={currentQuestion} revealed={revealed} onToggleReveal={handleToggleReveal} />
					<QuestionStepper
						currentIndex={currentIndex}
						total={filteredQuestions.length}
						onPrevious={handlePrevious}
						onNext={handleNext}
						onJumpTo={handleJumpTo}
					/>
					<Typography variant="caption" color="text.secondary" sx={{ textAlign: "center" }}>
						Keyboard shortcuts: j (next) • k (previous) • r (reveal/hide)
					</Typography>
				</>
			)}
		</Stack>
	);
}
