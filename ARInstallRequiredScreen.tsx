import React from "react";
import { StyleSheet, View, NativeModules } from "react-native";
import LottieView from "lottie-react-native";
import { Text, Button, Card } from "react-native-paper";

const Installer = NativeModules.KSITInstaller;

const ARInstallRequiredScreen = ({ navigation }) => {
  const handleInstall = async () => {
    try {
      await Installer.installARApp(); // Local APK installer
    } catch (e) {
      console.log("Local install error:", e);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card} elevation={3}>
        <View style={styles.animationWrapper}>
          <LottieView
            source={require("../../assets/lottie/ar_scanner.json")}
            autoPlay
            loop
            style={styles.lottie}
          />
        </View>

        <Text variant="headlineSmall" style={styles.title}>
          AR App Required
        </Text>

        <Text variant="bodyMedium" style={styles.subtitle}>
          To explore the KSIT 3D Campus, install the AR Experience app.
        </Text>

        <Button
          mode="contained"
          onPress={handleInstall}
          style={styles.downloadBtn}
          contentStyle={{ height: 48 }}
        >
          Install AR App
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.goBack()}
          style={styles.retryBtn}
          contentStyle={{ height: 48 }}
        >
          Retry Launch
        </Button>

        <Text style={styles.note}>
          After installing, return here and press “Retry Launch”.
        </Text>
      </Card>
    </View>
  );
};

export default ARInstallRequiredScreen;
