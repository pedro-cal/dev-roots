export type ChallengeCategory = {
	id: string;
	title: string;
	description: string;
};

export type CodingChallenge = {
	id: string;
	title: string;
	categoryId: string;
	difficulty: "easy" | "medium" | "hard";
	description: string;
	tags?: string[];
};

export type CodingTopic = {
	id: string;
	title: string;
	description: string;
	totalChallenges: number;
	categories: ChallengeCategory[];
	challenges: CodingChallenge[];
};

export type TestCase = {
	description: string;
	input?: any;
	expected: any;
};

export type TestResult = {
	passed: boolean;
	description: string;
	expected?: any;
	actual?: any;
	error?: string;
};

export type ChallengeConfig = {
	id: string;
	title: string;
	description: string;
	difficulty: "easy" | "medium" | "hard";
	initialCode: string;
	solution: string;
	testCases: TestCase[];
	hints?: string[];
	instructions?: string;
};

