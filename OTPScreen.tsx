import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Button,
  HelperText,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { AuthStackParamList } from "../navigation/AppNavigator";
import { useAuth } from "../context/AuthContext";

type Props = NativeStackScreenProps<AuthStackParamList, "OTP">;

export const OTPScreen = ({ route, navigation }: Props) => {
  const { phone } = route.params;
  const { verifyRegistration, resendOtp } = useAuth();

  const theme = useTheme();

  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resends, setResends] = useState(0);

  const handleVerify = async () => {
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      await verifyRegistration(phone, code);
      navigation.replace("MainMenu");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "OTP verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resends >= 3) {
      setError("Resend limit reached. Try again later.");
      return;
    }

    try {
      await resendOtp(phone, "register");
      setResends((prev) => prev + 1);
      setInfo("OTP resent. Please check your SMS inbox.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to resend OTP"
      );
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text style={styles.title}>Verify Your Phone</Text>
      <Text style={styles.subtitle}>OTP sent to {phone}</Text>

      {/* OTP Input */}
      <TextInput
        label="Enter 6-digit OTP"
        mode="outlined"
        keyboardType="number-pad"
        maxLength={6}
        value={code}
        onChangeText={setCode}
        style={styles.input}
        theme={{
          colors: {
            text: "#000",
            background: "#ffffff",
            primary: "#0057B8",
          },
        }}
      />

      {error && <HelperText type="error">{error}</HelperText>}
      {info && <HelperText type="info">{info}</HelperText>}

      {/* Verify Button */}
      <Button
        mode="contained"
        onPress={handleVerify}
        loading={loading}
        disabled={loading}
        contentStyle={styles.ctaContent}
        style={[styles.cta, { backgroundColor: "#0057B8" }]}
        labelStyle={{
          fontSize: 16,
          fontWeight: "700",
          color: "white",
        }}
      >
        Verify & Continue
      </Button>

      {/* Resend OTP */}
      <Button
        mode="text"
        onPress={handleResend}
        disabled={resends >= 3}
        labelStyle={{
          color: "#0057B8",
          fontWeight: "600",
        }}
      >
        Resend OTP ({3 - resends} left)
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 28,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    color: "#003E80",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
    marginBottom: 20,
  },
  input: {
    marginBottom: 12,
    borderRadius: 12,
  },
  cta: {
    marginTop: 8,
    borderRadius: 14,
    elevation: 3,
  },
  ctaContent: {
    height: 52,
  },
});

export default OTPScreen;