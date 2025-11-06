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

import type { PracticeSession } from "@/types/practice";

const sessions: PracticeSession[] = [
	{
		id: "practice-session-01",
		title: "Toggle practice session 01",
		description:
			"Practice real Toggl-style frontend test questions focused on monetization scenarios — including React performance, billing logic, A/B testing, and architecture design.",
		totalQuestions: 23,
		dataFile: "/data/practice-session-01.json",
	},
	{
		id: "practice-session-02",
		title: "Toggle practice session 02",
		description:
			"Practice real Toggl-style frontend test questions focused on architecture scenarios — including React performance, billing logic, A/B testing, and architecture design.",
		totalQuestions: 16,
		dataFile: "/data/practice-session-02.json",
	},
];

export default function Page(): React.JSX.Element {
	const router = useRouter();

	return (
		<Stack spacing={3}>
			<Stack spacing={1}>
				<Typography variant="h4">Practice Sessions</Typography>
				<Typography color="text.secondary">Select a practice session to begin</Typography>
			</Stack>
			<Card>
				<Box sx={{ overflowX: "auto" }}>
					<Table sx={{ minWidth: "800px" }}>
						<TableHead>
							<TableRow>
								<TableCell>Title</TableCell>
								<TableCell>Description</TableCell>
								<TableCell>Questions</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{sessions.map((session) => (
								<TableRow
									key={session.id}
									hover
									onClick={() => router.push(`/dashboard/practice-sessions/${session.id}`)}
									sx={{ cursor: "pointer" }}
								>
									<TableCell>
										<Typography variant="subtitle2">{session.title}</Typography>
									</TableCell>
									<TableCell>{session.description}</TableCell>
									<TableCell>{session.totalQuestions}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Box>
			</Card>
		</Stack>
	);
}
