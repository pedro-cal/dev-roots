"use client";

import * as React from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

interface ChallengeEditorProps {
	files: Record<string, string>;
	challengeId: string;
	onCodeChange?: (code: string) => void;
}

export function ChallengeEditor({ files, challengeId, onCodeChange }: ChallengeEditorProps): React.JSX.Element {
	const storageKey = `coding-challenge:${challengeId}`;

	// Load saved code from localStorage
	const [savedFiles, setSavedFiles] = React.useState<Record<string, string>>(files);

	React.useEffect(() => {
		const saved = localStorage.getItem(storageKey);
		if (saved) {
			try {
				const parsed = JSON.parse(saved);
				setSavedFiles(parsed);
			} catch (e) {
				setSavedFiles(files);
			}
		}
	}, [storageKey, files]);

	// Save code changes to localStorage
	const handleCodeChange = React.useCallback(
		(newFiles: Record<string, string>) => {
			localStorage.setItem(storageKey, JSON.stringify(newFiles));
			setSavedFiles(newFiles);
			if (onCodeChange && newFiles["/App.tsx"]) {
				onCodeChange(newFiles["/App.tsx"]);
			}
		},
		[storageKey, onCodeChange]
	);

	return (
		<Sandpack
			template="react-ts"
			files={savedFiles}
			theme="dark"
			options={{
				showNavigator: false,
				showTabs: true,
				showLineNumbers: true,
				editorHeight: 500,
				editorWidthPercentage: 60,
			}}
			customSetup={{
				dependencies: {
					"react": "^18.2.0",
					"react-dom": "^18.2.0",
				},
			}}
		/>
	);
}

