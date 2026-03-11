export type AppEnvironment = "development" | "staging" | "production";

export type FeatureFlags = Readonly<{
  enableInventoryV2: boolean;
  enableTaskOptimizations: boolean;
}>;

export type AppConfig = Readonly<{
  appEnv: AppEnvironment;
  apiBaseUrl: string;
  sentryDsn?: string;
  featureFlags: FeatureFlags;
}>;

function resolveEnvironment(value: string | undefined): AppEnvironment {
  if (
    value === "development" ||
    value === "staging" ||
    value === "production"
  ) {
    return value;
  }

  return "development";
}

function resolveBoolean(value: string | undefined, fallback = false): boolean {
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

const appEnv = resolveEnvironment(process.env.EXPO_PUBLIC_APP_ENV);
const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? "";
const sentryDsn = process.env.EXPO_PUBLIC_SENTRY_DSN?.trim() || undefined;

if (appEnv === "production" && !apiBaseUrl) {
  throw new Error(
    "Missing EXPO_PUBLIC_API_BASE_URL for production environment.",
  );
}

export const appConfig: AppConfig = Object.freeze({
  appEnv,
  apiBaseUrl,
  sentryDsn,
  featureFlags: Object.freeze({
    enableInventoryV2: resolveBoolean(
      process.env.EXPO_PUBLIC_FF_ENABLE_INVENTORY_V2,
    ),
    enableTaskOptimizations: resolveBoolean(
      process.env.EXPO_PUBLIC_FF_ENABLE_TASK_OPTIMIZATIONS,
    ),
  }),
});

export { appEnv };
