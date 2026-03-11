import type { TextInputProps as RNTextInputProps } from "react-native";
import {
    TextInput as RNTextInput,
    StyleSheet,
    Text,
    View,
    useColorScheme,
} from "react-native";

import { colorSchemes, radius, spacing } from "@/src/core/theme";

export type TextInputProps = Omit<
  RNTextInputProps,
  "value" | "onChangeText" | "placeholder"
> & {
  label?: string;
  value: string;
  onChangeText: NonNullable<RNTextInputProps["onChangeText"]>;
  placeholder?: RNTextInputProps["placeholder"];
  errorMessage?: string;
};

export function TextInput({
  label,
  value,
  onChangeText,
  placeholder,
  errorMessage,
  style,
  ...rest
}: TextInputProps) {
  const mode = useColorScheme() === "dark" ? "dark" : "light";
  const colors = colorSchemes[mode];

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={[styles.label, { color: colors.textPrimary }]}>
          {label}
        </Text>
      ) : null}

      <RNTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.input,
          {
            color: colors.textPrimary,
            backgroundColor: colors.surface,
            borderColor: errorMessage ? colors.danger : colors.border,
          },
          style,
        ]}
        {...rest}
      />

      {errorMessage ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    marginBottom: spacing.xs,
    fontSize: 14,
    fontWeight: "500",
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  errorText: {
    marginTop: spacing.xs,
    fontSize: 12,
  },
});
