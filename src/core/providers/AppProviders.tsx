import type { PropsWithChildren } from "react";

import { QueryProvider } from "./QueryProvider";
import { ReduxProvider } from "./ReduxProvider";

type AppProvidersProps = PropsWithChildren;

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ReduxProvider>
      <QueryProvider>{children}</QueryProvider>
    </ReduxProvider>
  );
}
