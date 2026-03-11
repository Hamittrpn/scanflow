import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { AppProviders } from "@/src/core/providers";
import { AppShell } from "@/src/core/shell";

export default function RootLayout() {
  return (
    <AppProviders>
      <AppShell>
        <Slot />
        <StatusBar style="auto" />
      </AppShell>
    </AppProviders>
  );
}
