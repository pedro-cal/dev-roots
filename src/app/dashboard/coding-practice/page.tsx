"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import type { CodingTopic } from "@/types/coding-challenge";

const topics: CodingTopic[] = [
	{
		id: "react-interview-essentials",
		title: "React Interview Essentials",
		description:
			"Master the most common React coding challenges asked in frontend interviews. Practice state management, data fetching, forms, performance optimization, and modern React patterns.",
		totalChallenges: 10,
		categories: [],
		challenges: [],
	},
	{
		id: "api-manipulation",
		title: "API Response Data Manipulation",
		description:
			"Master data transformation, aggregation, sorting, enrichment, formatting, error handling, and async patterns for API responses in React applications.",
		totalChallenges: 8,
		categories: [],
		challenges: [],
	},
];

export default function Page(): React.JSX.Element {
	const router = useRouter();

	return (
		<Stack spacing={3}>
			<Stack spacing={1}>
				<Typography variant="h4">Coding Practice</Typography>
				<Typography color="text.secondary">Select a topic to view coding challenges</Typography>
			</Stack>
			<Card>
				<Box sx={{ overflowX: "auto" }}>
					<Table sx={{ minWidth: "800px" }}>
						<TableHead>
							<TableRow>
								<TableCell>Topic</TableCell>
								<TableCell>Description</TableCell>
								<TableCell>Challenges</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{topics.map((topic) => (
								<TableRow
									key={topic.id}
									hover
									onClick={() => router.push(`/dashboard/coding-practice/${topic.id}`)}
									sx={{ cursor: "pointer" }}
								>
									<TableCell>
										<Typography variant="subtitle2">{topic.title}</Typography>
									</TableCell>
									<TableCell>{topic.description}</TableCell>
									<TableCell>{topic.totalChallenges}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Box>
			</Card>
		</Stack>
	);
}

