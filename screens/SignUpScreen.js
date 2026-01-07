import { View, Text, StyleSheet, TextInput, Button } from 'react-native';
import React, { useState } from 'react';

export default function SignUpScreen({ navigation }) {
  const [accountName, setAccountName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSignUp = () => {
    if (!accountName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('All fields are required!');
      return;
    }

    if (!validateEmail(email)) {
      setError('Invalid email format!');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setError('');
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput 
        placeholder="Account name" 
        style={styles.input} 
        value={accountName}
        onChangeText={setAccountName}
      />

      <TextInput 
        placeholder="Email"  
        style={styles.input} 
        value={email}
        onChangeText={setEmail}
      />

      <TextInput 
        placeholder="Password" 
        secureTextEntry 
        style={styles.input} 
        value={password}
        onChangeText={setPassword}
      />

      <TextInput 
        placeholder="Confirm Password" 
        secureTextEntry 
        style={styles.input} 
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Button title="Sign Up" onPress={handleSignUp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  input: {
    width: '80%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 10,
  },
});
