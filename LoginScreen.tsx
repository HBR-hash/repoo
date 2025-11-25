// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Image, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Button,
  HelperText,
  Text,
  TextInput,
  Card,
} from 'react-native-paper';
import { AuthStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = ({ navigation }: Props) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      {/* 🟦 Header Section */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/ksit_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Sign in to explore KSIT Campus</Text>
      </View>

      {/* ⚪ Form Card */}
      <Card style={styles.card} mode="elevated">
        <Card.Content>

          <TextInput
            label="Email"
            mode="outlined"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />

          {error && <HelperText type="error">{error}</HelperText>}

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.primaryBtn}
            contentStyle={{ height: 48 }}
            labelStyle={{ fontSize: 16, fontWeight: '600' }}
          >
            Login
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.navigate('ForgotPassword')}
            style={styles.forgot}
            labelStyle={{ color: '#0057B8' }}
          >
            Forgot password?
          </Button>

        </Card.Content>
      </Card>

      {/* 📝 Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>New to KSIT AR Campus Explorer?</Text>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Register')}
          style={styles.createBtn}
          labelStyle={{ color: '#0057B8', fontWeight: '600' }}
        >
          Create an account
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'theme.colors.background',
  },

  header: {
    paddingTop: Platform.OS === 'ios' ? 80 : 60,
    paddingBottom: 32,
    alignItems: 'center',
  },

  logo: {
    width: 100,
    height: 72,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#58a0ecff',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    color: 'rgba(145, 145, 218, 1)',
    textAlign: 'center',
    paddingHorizontal: 30,
  },

  card: {
    marginHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 6,
    backgroundColor: '#020101ff',
  },

  input: {
    marginBottom: 14,
  },

  primaryBtn: {
    marginTop: 4,
    borderRadius: 12,
    backgroundColor: '#0057B8',
  },

  forgot: {
    marginTop: 4,
    alignSelf: 'center',
  },

  footer: {
    marginTop: 18,
    alignItems: 'center',
  },

  footerText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },

  createBtn: {
    borderRadius: 12,
    width: '70%',
    borderColor: '#C5DBFF',
  },
});

export default LoginScreen;