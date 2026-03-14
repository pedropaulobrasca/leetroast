import type { Metadata } from "next";
import { IBM_Plex_Mono, JetBrains_Mono } from "next/font/google";
import { TRPCProvider } from "@/trpc/client";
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
	description: "LeetRoast",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${jetbrainsMono.variable} ${ibmPlexMono.variable} font-mono bg-bg-page text-text-primary`}
			>
				<TRPCProvider>{children}</TRPCProvider>
			</body>
		</html>
	);
}
