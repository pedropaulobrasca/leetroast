import type { Metadata } from "next";
import { IBM_Plex_Mono, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import { NavBar } from "@/components/navbar";
import { TRPCReactProvider } from "@/trpc/client";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
});

const ibmPlexMono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500", "700"],
	variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
	title: "LeetRoast",
	description: "Paste your code. Get roasted.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${jetbrainsMono.variable} ${ibmPlexMono.variable} font-mono antialiased bg-bg-page text-text-primary`}
			>
				<Suspense>
					<TRPCReactProvider>
						<NavBar.Root>
							<NavBar.Logo />
							<NavBar.Spacer />
							<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
						</NavBar.Root>
						{children}
					</TRPCReactProvider>
				</Suspense>
			</body>
		</html>
	);
}
