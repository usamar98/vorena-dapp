"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, base, baseSepolia, sepolia } from "wagmi/chains";

export const wagmiConfig = getDefaultConfig({
  appName: "Vorena DApp",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "vorena_dapp_dev",
  chains: [mainnet, base, baseSepolia, sepolia],
  ssr: true,
});
