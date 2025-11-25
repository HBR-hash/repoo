import React, { useCallback, useState } from "react";
import {
  Platform,
  StyleSheet,
  View,
  ScrollView,
  Alert,
  NativeModules,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button, Card, HelperText, Text } from "react-native-paper";
import { AppStackParamList } from "../navigation/AppNavigator";
import { useAuth } from "../context/AuthContext";
import { useARAvailability } from "../hooks/useARAvailability";
import { ENV } from "../config/env";

import {
  launchARExperience,
  checkARAvailability,
} from "../modules/KSITARLauncher";

type Props = NativeStackScreenProps<AppStackParamList, "MainMenu">;

export const MainMenuScreen = ({ navigation }: Props) => {
  const { user, logout, refreshProfile } = useAuth();
  const { available, checking, refresh } = useARAvailability();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const Installer = NativeModules.KSITInstaller;

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  if (!user) return null;

  // ⭐ FINAL UPDATED INSTALL HANDLER
  const handleInstall = async () => {
    try {
      const isInstalled = await checkARAvailability(ENV.UE_PACKAGE_NAME);

      if (isInstalled) {
        Alert.alert(
          "AR App Already Installed",
          "The KSIT AR app is already installed.\nDo you want to launch it or reinstall?",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Launch",
              onPress: () => handleLaunch(),
            },
            {
              text: "Reinstall",
              onPress: async () => {
                try {
                  Alert.alert(
                    "Confirm Update",
                    "Android will ask to update/replace the AR app.",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Continue",
                        onPress: async () => {
                          try {
                            await Installer.installARApp();

                            // ⭐ FORCE CHECK AFTER RE-INSTALL
                            setTimeout(async () => {
                              const installedNow =
                                await checkARAvailability(ENV.UE_PACKAGE_NAME);
                              console.log(
                                "AFTER REINSTALL CHECK:",
                                installedNow
                              );
                              refresh();
                            }, 2000);
                          } catch (e) {
                            Alert.alert(
                              "Installation Failed",
                              "Could not reinstall AR app."
                            );
                          }
                        },
                      },
                    ]
                  );
                } catch (e) {
                  Alert.alert("Error", "Unable to reinstall AR app.");
                }
              },
            },
          ]
        );
      } else {
        Alert.alert(
          "Install AR App",
          "This will install the KSIT AR 3D experience.\nContinue?",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Install",
              onPress: async () => {
                try {
                  await Installer.installARApp();

                  // ⭐ FORCE CHECK AFTER INSTALL
                  setTimeout(async () => {
                    const installedNow = await checkARAvailability(
                      ENV.UE_PACKAGE_NAME
                    );
                    console.log("AFTER INSTALL CHECK:", installedNow);
                    refresh();
                  }, 2000);
                } catch (e) {
                  Alert.alert(
                    "Installation Failed",
                    "Could not install AR app."
                  );
                }
              },
            },
          ]
        );
      }
    } catch (err) {
      console.log("Install check error:", err);
    }
  };

  // ⭐ LAUNCH HANDLER
  const handleLaunch = async () => {
    setError(null);
    setLoading(true);
    try {
      await launchARExperience(ENV.UE_PACKAGE_NAME, ENV.UE_ACTIVITY_NAME);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to launch AR experience"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, {user.name}</Text>
        <Text style={styles.sub}>
          Ready to explore the KSIT campus in augmented reality?
        </Text>
      </View>

      {/* Profile */}
      <Card style={styles.card}>
        <Card.Title title="Your profile" titleStyle={styles.title} />
        <Card.Content>
          <Text style={styles.text}>Email: {user.email}</Text>
          <Text style={styles.text}>Phone: {user.phone}</Text>
        </Card.Content>

        <Card.Actions>
          <Button
            onPress={() => navigation.navigate("EditProfile")}
            style={styles.smallBtn}
            labelStyle={styles.smallLabel}
          >
            Edit
          </Button>
          <Button
            onPress={refreshProfile}
            style={styles.smallBtn}
            labelStyle={styles.smallLabel}
          >
            Refresh
          </Button>
        </Card.Actions>
      </Card>

      {/* AR Launcher */}
      {Platform.OS === "android" && (
        <Card style={styles.card}>
          <Card.Title title="KSIT AR Experience" titleStyle={styles.title} />
          <Card.Content>
            <Text style={styles.text}>
              Launch the Unreal Engine powered KSIT AR campus walkthrough.
            </Text>
          </Card.Content>

          <Card.Actions>
            {available ? (
              <Button
                mode="contained"
                onPress={handleLaunch}
                loading={loading}
                style={styles.launchBtn}
                labelStyle={{ color: "#000", fontWeight: "700" }}
              >
                Launch AR
              </Button>
            ) : (
              <Button
                mode="contained"
                onPress={handleInstall}
                style={styles.installBtn}
                labelStyle={{ color: "#000", fontWeight: "700" }}
              >
                Install AR App
              </Button>
            )}
          </Card.Actions>
        </Card>
      )}

      {/* Logout */}
      <Button
        mode="outlined"
        onPress={logout}
        style={styles.logout}
        labelStyle={{ color: "#000" }}
      >
        Logout
      </Button>

      {error && <HelperText type="error">{error}</HelperText>}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F7F9FF",
    paddingBottom: 40,
  },
  header: {
    marginBottom: 12,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
  },
  sub: {
    color: "#444",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 14,
    borderRadius: 14,
    elevation: 3,
    paddingBottom: 10,
  },
  title: { color: "#000", fontSize: 18, fontWeight: "700" },
  text: { color: "#000", fontSize: 15, marginBottom: 4 },
  smallBtn: {
    backgroundColor: "#E6E6E6",
    borderRadius: 10,
  },
  smallLabel: {
    color: "#000",
    fontWeight: "600",
  },
  installBtn: {
    backgroundColor: "#E6E6E6",
    borderRadius: 10,
    height: 46,
  },
  launchBtn: {
    backgroundColor: "#C0E8FF",
    borderRadius: 10,
    height: 46,
  },
  logout: {
    borderRadius: 10,
    marginTop: 10,
  },
});
