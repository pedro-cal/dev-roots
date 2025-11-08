import * as React from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CheckCircle as CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { XCircle as ErrorIcon } from "@phosphor-icons/react/dist/ssr/XCircle";

import type { TestResult } from "@/types/coding-challenge";

interface TestResultsProps {
	results: TestResult[];
	isRunning?: boolean;
}

export function TestResults({ results, isRunning }: TestResultsProps): React.JSX.Element {
	const passedCount = results.filter((r) => r.passed).length;
	const totalCount = results.length;
	const allPassed = passedCount === totalCount && totalCount > 0;

	if (isRunning) {
		return (
			<Card>
				<CardContent>
					<Typography>Running tests...</Typography>
				</CardContent>
			</Card>
		);
	}

	if (results.length === 0) {
		return (
			<Card>
				<CardContent>
					<Typography color="text.secondary">Click "Run Tests" to validate your solution</Typography>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card>
			<CardContent>
				<Stack spacing={2}>
					<Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
						<Typography variant="h6">Test Results</Typography>
						<Typography variant="subtitle1" color={allPassed ? "success.main" : "error.main"}>
							{passedCount} / {totalCount} passed
						</Typography>
					</Box>

					{allPassed && (
						<Alert severity="success" icon={<CheckCircleIcon />}>
							All tests passed! Great job! 🎉
						</Alert>
					)}

					<Stack spacing={1}>
						{results.map((result, index) => (
							<Box
								key={index}
								sx={{
									p: 2,
									borderRadius: 1,
									bgcolor: result.passed ? "success.lighter" : "error.lighter",
									border: 1,
									borderColor: result.passed ? "success.main" : "error.main",
								}}
							>
								<Stack direction="row" spacing={1} alignItems="flex-start">
									{result.passed ? (
										<CheckCircleIcon color="success" fontSize="small" />
									) : (
										<ErrorIcon color="error" fontSize="small" />
									)}
									<Box sx={{ flex: 1 }}>
										<Typography variant="body2" fontWeight={500}>
											{result.description}
										</Typography>
										{!result.passed && (
											<Stack spacing={0.5} sx={{ mt: 1 }}>
												{result.error && (
													<Typography variant="caption" color="error">
														Error: {result.error}
													</Typography>
												)}
												{result.expected !== undefined && (
													<Typography variant="caption" color="text.secondary">
														Expected: {JSON.stringify(result.expected)}
													</Typography>
												)}
												{result.actual !== undefined && (
													<Typography variant="caption" color="text.secondary">
														Received: {JSON.stringify(result.actual)}
													</Typography>
												)}
											</Stack>
										)}
									</Box>
								</Stack>
							</Box>
						))}
					</Stack>
				</Stack>
			</CardContent>
		</Card>
	);
}

