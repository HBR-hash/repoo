import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, HelperText, Text, TextInput, Card } from 'react-native-paper';
import { AuthStackParamList } from '../navigation/AppNavigator';
import { useAuth } from '../context/AuthContext';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen = ({ navigation }: Props) => {
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      await forgotPassword(email.trim());
      setInfo('OTP sent to your registered phone number.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <Text style={styles.header}>Forgot Password?</Text>
      <Text style={styles.sub}>
        Enter your registered email. We'll send a reset OTP to your phone.
      </Text>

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
            theme={{ colors: { text: '#000' } }}
          />

          {error && <HelperText type="error">{error}</HelperText>}
          {info && <HelperText type="info">{info}</HelperText>}

          <Button
            mode="contained"
            onPress={handleRequest}
            loading={loading}
            disabled={loading}
            style={styles.primaryBtn}
            contentStyle={{ height: 48 }}
          >
            Send Reset OTP
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.navigate('ResetPassword')}
            style={styles.linkBtn}
            labelStyle={{ color: '#0057B8', fontWeight: '600' }}
          >
            Already have OTP? Reset now
          </Button>

        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#F4F7FB'
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
    color: '#003E80'
  },
  sub: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14,
    color: '#555'
  },
  card: {
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: '#FFFFFF'
  },
  input: {
    marginBottom: 14
  },
  primaryBtn: {
    marginTop: 6,
    backgroundColor: '#0057B8',
    borderRadius: 12
  },
  linkBtn: {
    marginTop: 4,
    alignSelf: 'center'
  }
});

export default ForgotPasswordScreen;