"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import type { ChallengeConfig, TestResult } from "@/types/coding-challenge";
import { ChallengeEditor } from "@/components/dashboard/coding-practice/ChallengeEditor";
import { ChallengeLayout } from "@/components/dashboard/coding-practice/ChallengeLayout";
import { TestResults } from "@/components/dashboard/coding-practice/TestResults";

export default function Page({
	params,
}: {
	params: Promise<{ topicId: string; challengeId: string }>;
}): React.JSX.Element {
	const { topicId, challengeId } = React.use(params);
	const [challengeConfig, setChallengeConfig] = React.useState<ChallengeConfig | null>(null);
	const [testResults, setTestResults] = React.useState<TestResult[]>([]);
	const [isRunning, setIsRunning] = React.useState(false);
	const [loading, setLoading] = React.useState(true);
	const [currentCode, setCurrentCode] = React.useState<string>("");

	React.useEffect(() => {
		// Load challenge config
		import(`@/data/coding-challenges/${topicId}/${challengeId}.ts`)
			.then((module) => {
				setChallengeConfig(module.challengeConfig);
				setLoading(false);
			})
			.catch(() => setLoading(false));
	}, [topicId, challengeId]);

	const handleReset = () => {
		const storageKey = `coding-challenge:${challengeId}`;
		localStorage.removeItem(storageKey);
		window.location.reload();
	};

	const handleRunTests = () => {
		if (!challengeConfig) return;

		setIsRunning(true);
		// Simulate test execution
		setTimeout(() => {
			try {
				// Run test cases against current code
				const results: TestResult[] = challengeConfig.testCases.map((testCase) => {
					try {
						// This is a simplified validation - in production you'd execute the code
						// For now, we'll just check if TODO comments are removed
						const hasTodos = currentCode.includes("// TODO");

						if (hasTodos) {
							return {
								passed: false,
								description: testCase.description,
								expected: testCase.expected,
								actual: "Code still contains TODO comments",
								error: "Complete all TODO items",
							};
						}

						// Basic validation passed
						return {
							passed: true,
							description: testCase.description,
							expected: testCase.expected,
						};
					} catch (error) {
						return {
							passed: false,
							description: testCase.description,
							expected: testCase.expected,
							error: error instanceof Error ? error.message : "Unknown error",
						};
					}
				});

				setTestResults(results);
			} finally {
				setIsRunning(false);
			}
		}, 1000);
	};

	if (loading) {
		return (
			<Box sx={{ textAlign: "center", py: 4 }}>
				<Typography>Loading challenge...</Typography>
			</Box>
		);
	}

	if (!challengeConfig) {
		return (
			<Box sx={{ textAlign: "center", py: 4 }}>
				<Typography color="error">Challenge not found</Typography>
			</Box>
		);
	}

	const files = {
		"/App.tsx": challengeConfig.initialCode,
	};

	return (
		<ChallengeLayout config={challengeConfig} onReset={handleReset} onRunTests={handleRunTests}>
			<Stack spacing={3}>
				<ChallengeEditor files={files} challengeId={challengeId} onCodeChange={setCurrentCode} />
				<TestResults results={testResults} isRunning={isRunning} />
			</Stack>
		</ChallengeLayout>
	);
}

