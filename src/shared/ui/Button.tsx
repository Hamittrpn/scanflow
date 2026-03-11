import type { PressableProps, StyleProp, ViewStyle } from "react-native";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from "react-native";

import { colorSchemes, radius, spacing } from "@/src/core/theme";

export type ButtonProps = Omit<PressableProps, "style"> & {
  title: string;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  title,
  onPress,
  disabled,
  loading = false,
  style,
  ...rest
}: ButtonProps) {
  const mode = useColorScheme() === "dark" ? "dark" : "light";
  const colors = colorSchemes[mode];
  const isDisabled = Boolean(disabled) || loading;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: colors.primary,
          opacity: isDisabled ? 0.6 : pressed ? 0.85 : 1,
        },
        style,
      ]}
      {...rest}
    >
      <View style={styles.content}>
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator color={colors.surface} size="small" />
          </View>
        ) : null}
        <Text style={[styles.title, { color: colors.surface }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  loaderContainer: {
    marginRight: spacing.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
});
