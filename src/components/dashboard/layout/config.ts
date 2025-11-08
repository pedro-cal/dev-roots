import type { NavItemConfig } from "@/types/nav";
import { paths } from "@/paths";

export const navItems = [
	{ key: "overview", title: "Overview", href: paths.dashboard.overview, icon: "chart-pie" },
	{ key: "practice-sessions", title: "Practice Sessions", href: paths.dashboard.practiceSessions, icon: "book-open" },
	{ key: "coding-practice", title: "Coding Practice", href: paths.dashboard.codingPractice, icon: "code" },
	// { key: 'customers', title: 'Customers', href: paths.dashboard.customers, icon: 'users' },
	// { key: 'integrations', title: 'Integrations', href: paths.dashboard.integrations, icon: 'plugs-connected' },
	// { key: 'settings', title: 'Settings', href: paths.dashboard.settings, icon: 'gear-six' },
	// { key: 'account', title: 'Account', href: paths.dashboard.account, icon: 'user' },
	// { key: 'error', title: 'Error', href: paths.errors.notFound, icon: 'x-square' },
] satisfies NavItemConfig[];
