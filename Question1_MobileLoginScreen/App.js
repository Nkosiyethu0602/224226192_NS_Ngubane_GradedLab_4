import { StatusBar } from 'expo-status-bar';
import {useState} from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    if(username.trim().length === 0 || password.trim().length === 0 ){
      setMessage('Please fill up both username and password fields');
    }else if (username === 'admin' && password ==='1234'){
      setMessage('Login successful!!')
    }else{
      setMessage('Invalid credentials,Please try again!')
    }
  }

  const isSuccess = message.includes('successful')

  return (

    <View style={styles.container}>
      <Text style ={styles.title}>Welcome Please Login to your Account</Text>
      <TextInput
        style={styles.input}
        placeholder='Enter username...'
        value={username}
        onChangeText={text => setUsername(text)}
      />

      <TextInput
        style={styles.input}
        placeholder='Enter password...'
        value={password}
        onChangeText={text => setPassword(text)}
        secureTextEntry={true}
      />

      <View style ={[styles.buttonContainer]}>
        <Button title='Login' onPress={handleLogin}/>
      </View>

      {message.length> 0 && (
        <View >
          <Text style ={[styles.message,{color:isSuccess ?'green':'red'}]}>
            {message}
          </Text>
          
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    borderBlockColor: 'black',
    borderWidth: 1,
    borderRadius: 35,
    
  },

  title: {
    fontSize: 25,
    marginTop: 25,
    fontWeight:'600',
  },

  input: {
    width: '80%',
    padding: 10,
    marginVertical: 8,
    borderBlockColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    
  },

  buttonContainer: {
    marginTop:20,
    fontSize: 12,
    width: '90%',
    borderRadius: '98'
  },

  message: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center'
  }


});
