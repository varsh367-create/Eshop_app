import { View, Text,Button,StyleSheet,TextInput } from 'react-native'
import React from 'react'
import { Colors } from '../constants/Colors';
import { useState } from 'react';

export default function SignInScreen({ setIsLoggedIn }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignIn = () => {
        if (!email.trim() || !password.trim()) {
            setError('Email and password are required!');
            return;
        }
        setError('');
        setIsLoggedIn(true);
    }
  return (
    <View style={styles.container}>
         
          <Text style={styles.title}>SignIn</Text>
          <TextInput
              style={styles.input}
              placeholder='Email'
              value={email}
              onChangeText={setEmail}
          />
          <TextInput
              style={styles.input}
              placeholder='password'
              secureTextEntry
              value={password}
              onChangeText={setPassword}
          />
        
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          {/* <Button title="Sign In" onPress={() => setIsLoggedIn(true)} /> */}
           <Button title="Sign In" onPress={handleSignIn} />
      </View>
  )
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
    marginBottom: 15,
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