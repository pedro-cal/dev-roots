"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";

interface ToolbarProps {
	section: string;
	onSectionChange: (section: string) => void;
	searchTerm: string;
	onSearchChange: (term: string) => void;
	hideSeen: boolean;
	onHideSeenChange: (hide: boolean) => void;
	seenCount: number;
	totalCount: number;
}

const sections = ["All", "Open-Ended", "Code Reading", "Billing", "Architecture", "Theory"];

export function Toolbar({
	section,
	onSectionChange,
	searchTerm,
	onSearchChange,
	hideSeen,
	onHideSeenChange,
	seenCount,
	totalCount,
}: ToolbarProps): React.JSX.Element {
	return (
		<Stack spacing={2}>
			<Stack direction="row" spacing={2} sx={{ alignItems: "center", flexWrap: "wrap" }}>
				<FormControl sx={{ minWidth: 200 }}>
					<InputLabel>Section</InputLabel>
					<Select value={section} label="Section" onChange={(e) => onSectionChange(e.target.value)}>
						{sections.map((s) => (
							<MenuItem key={s} value={s}>
								{s}
							</MenuItem>
						))}
					</Select>
				</FormControl>

				<TextField
					placeholder="Search questions..."
					value={searchTerm}
					onChange={(e) => onSearchChange(e.target.value)}
					sx={{ flex: 1, minWidth: 200 }}
				/>

				<FormControlLabel
					control={<Switch checked={hideSeen} onChange={(e) => onHideSeenChange(e.target.checked)} />}
					label="Hide seen"
				/>

				<Chip label={`${seenCount} / ${totalCount} seen`} color="primary" variant="outlined" />
			</Stack>
		</Stack>
	);
}
