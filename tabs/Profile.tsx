import { View, Text,StyleSheet,Button } from 'react-native'
import React from 'react'

export default function Profile({setIsLoggedIn}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Button title="logout" onPress={() => setIsLoggedIn(false)} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft:18,
    //marginBottom: 20,
 
  },
});
