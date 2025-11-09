import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowClockwise as RefreshIcon } from "@phosphor-icons/react/dist/ssr/ArrowClockwise";
import { Play as PlayArrowIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { Lightbulb as LightbulbIcon } from "@phosphor-icons/react/dist/ssr/Lightbulb";

import type { ChallengeConfig } from "@/types/coding-challenge";

interface ChallengeLayoutProps {
	config: ChallengeConfig;
	onReset: () => void;
	onRunTests: () => void;
	children: React.ReactNode;
}

export function ChallengeLayout({ config, onReset, onRunTests, children }: ChallengeLayoutProps): React.JSX.Element {
	const [showHints, setShowHints] = React.useState(false);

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
				<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
					<Typography variant="h4">{config.title}</Typography>
					<Chip label={config.difficulty} size="small" color={getDifficultyColor(config.difficulty) as any} />
				</Box>
				<Typography color="text.secondary">{config.description}</Typography>
			</Stack>

			<Card>
				<CardContent>
					<Stack spacing={2}>
						<Typography variant="h6">Instructions</Typography>
						<Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
							{config.instructions || "Complete the TODO comments in the code editor below. Your solution should pass all test cases."}
						</Typography>

						{config.hints && config.hints.length > 0 && (
							<Box>
								<Button
									startIcon={<LightbulbIcon />}
									size="small"
									onClick={() => setShowHints(!showHints)}
									variant="outlined"
								>
									{showHints ? "Hide Hints" : "Show Hints"}
								</Button>
								{showHints && (
									<Stack spacing={1} sx={{ mt: 2 }}>
										{config.hints.map((hint, index) => (
											<Typography key={index} variant="body2" color="text.secondary">
												💡 {hint}
											</Typography>
										))}
									</Stack>
								)}
							</Box>
						)}
					</Stack>
				</CardContent>
			</Card>

			<Stack direction="row" spacing={2}>
				<Button startIcon={<PlayArrowIcon />} variant="contained" onClick={onRunTests}>
					Run Tests
				</Button>
				<Button startIcon={<RefreshIcon />} variant="outlined" onClick={onReset}>
					Reset Challenge
				</Button>
			</Stack>

			{children}
		</Stack>
	);
}

