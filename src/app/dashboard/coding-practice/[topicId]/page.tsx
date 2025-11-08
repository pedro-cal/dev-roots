"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import type { CodingTopic, CodingChallenge } from "@/types/coding-challenge";

export default function Page({ params }: { params: Promise<{ topicId: string }> }): React.JSX.Element {
	const { topicId } = React.use(params);
	const router = useRouter();
	const [categoryFilter, setCategoryFilter] = React.useState<string>("all");
	const [sortBy, setSortBy] = React.useState<string>("default");

	const [topicData, setTopicData] = React.useState<CodingTopic | null>(null);
	const [loading, setLoading] = React.useState(true);

	React.useEffect(() => {
		fetch(`/data/coding-challenges/${topicId}.json`)
			.then((res) => res.json())
			.then((data) => {
				setTopicData(data);
				setLoading(false);
			})
			.catch(() => setLoading(false));
	}, [topicId]);

	const filteredChallenges = React.useMemo(() => {
		if (!topicData?.challenges) return [];
		let filtered = topicData.challenges;

		if (categoryFilter !== "all") {
			filtered = filtered.filter((c) => c.categoryId === categoryFilter);
		}

		if (sortBy === "difficulty") {
			const order = { easy: 1, medium: 2, hard: 3 };
			filtered = [...filtered].sort((a, b) => order[a.difficulty] - order[b.difficulty]);
		} else if (sortBy === "category") {
			filtered = [...filtered].sort((a, b) => a.categoryId.localeCompare(b.categoryId));
		}

		return filtered;
	}, [topicData, categoryFilter, sortBy]);

	if (loading) {
		return (
			<Box sx={{ textAlign: "center", py: 4 }}>
				<Typography>Loading challenges...</Typography>
			</Box>
		);
	}

	if (!topicData) {
		return (
			<Box sx={{ textAlign: "center", py: 4 }}>
				<Typography color="error">Topic not found</Typography>
			</Box>
		);
	}

	const getCategoryTitle = (categoryId: string) => {
		return topicData.categories.find((c) => c.id === categoryId)?.title || categoryId;
	};

	const getDifficultyColor = (difficulty: string) => {
		switch (difficulty) {
			case "easy":
				return "success";
			case "medium":
				return "warning";
			case "hard":
				return "error";
			default:
				return "default";
		}
	};

	return (
		<Stack spacing={3}>
			<Stack spacing={1}>
				<Typography variant="h4">{topicData.title}</Typography>
				<Typography color="text.secondary">{topicData.description}</Typography>
			</Stack>

			<Stack direction="row" spacing={2}>
				<FormControl sx={{ minWidth: 200 }}>
					<InputLabel>Category</InputLabel>
					<Select value={categoryFilter} label="Category" onChange={(e) => setCategoryFilter(e.target.value)}>
						<MenuItem value="all">All Categories</MenuItem>
						{topicData.categories.map((cat) => (
							<MenuItem key={cat.id} value={cat.id}>
								{cat.title}
							</MenuItem>
						))}
					</Select>
				</FormControl>

				<FormControl sx={{ minWidth: 200 }}>
					<InputLabel>Sort By</InputLabel>
					<Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
						<MenuItem value="default">Default</MenuItem>
						<MenuItem value="difficulty">Difficulty</MenuItem>
						<MenuItem value="category">Category</MenuItem>
					</Select>
				</FormControl>
			</Stack>

			<Card>
				<Box sx={{ overflowX: "auto" }}>
					<Table sx={{ minWidth: "800px" }}>
						<TableHead>
							<TableRow>
								<TableCell>Challenge</TableCell>
								<TableCell>Category</TableCell>
								<TableCell>Difficulty</TableCell>
								<TableCell>Description</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{filteredChallenges.map((challenge) => (
								<TableRow
									key={challenge.id}
									hover
									onClick={() => router.push(`/dashboard/coding-practice/${topicId}/${challenge.id}`)}
									sx={{ cursor: "pointer" }}
								>
									<TableCell>
										<Typography variant="subtitle2">{challenge.title}</Typography>
									</TableCell>
									<TableCell>
										<Chip label={getCategoryTitle(challenge.categoryId)} size="small" variant="outlined" />
									</TableCell>
									<TableCell>
										<Chip
											label={challenge.difficulty}
											size="small"
											color={getDifficultyColor(challenge.difficulty) as any}
										/>
									</TableCell>
									<TableCell>{challenge.description}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Box>
			</Card>
		</Stack>
	);
}

