import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import FloatingChat from "./components/FloatingChat";
import { AppLayout } from "./components/layout/app-layout";
import { LoggerProvider } from "./context/logger-context";
import { useZoom } from "./lib/use-zoom";
import AppsPage from "./pages/apps";
import Dashboard from "./pages/dashboard";
import FixPage from "./pages/fix";
import HelpPage from "./pages/help";
import LogsPage from "./pages/logs";
import Platforms from "./pages/platforms";
import RepoDetail from "./pages/repo-detail";
import SettingsPage from "./pages/settings";
import ToolsPage from "./pages/tools";

export default function App() {
	useZoom();
	return (
		<LoggerProvider>
			<BrowserRouter>
				<Routes>
					<Route element={<AppLayout />}>
						<Route path="/" element={<Dashboard />} />
						<Route path="/repo/:repoName" element={<RepoDetail />} />
						<Route path="/platforms" element={<Platforms />} />
						<Route path="/tools" element={<ToolsPage />} />
						<Route path="/logs" element={<LogsPage />} />
						<Route path="/apps" element={<AppsPage />} />
						<Route path="/help" element={<HelpPage />} />
						<Route path="/settings" element={<SettingsPage />} />
						<Route path="/fix" element={<FixPage />} />
						<Route path="/fix/:repo" element={<FixPage />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Route>
				</Routes>
				<FloatingChat />
			</BrowserRouter>
		</LoggerProvider>
	);
}
