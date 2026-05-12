import React, { useState } from 'react';
import { Alert, View, TextInput, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) Alert.alert(error.message);
    setLoading(false);
  }

  async function signUpWithEmail() {
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          username: username,
        },
      },
    });

    if (error) Alert.alert(error.message);
    else if (!session) Alert.alert('Please check your inbox for email verification!');
    setLoading(false);
  }

  return (
    <View className="flex-1 bg-slate-900 justify-center px-8">
      <Text className="text-pink-400 text-4xl font-bold mb-8 text-center">Labu</Text>
      
      {isSignUp && (
        <TextInput
          className="bg-slate-800 text-white p-4 rounded-xl mb-4"
          placeholder="Username"
          placeholderTextColor="#94a3b8"
          onChangeText={(text) => setUsername(text)}
          value={username}
          autoCapitalize="none"
        />
      )}

      <TextInput
        className="bg-slate-800 text-white p-4 rounded-xl mb-4"
        placeholder="Email"
        placeholderTextColor="#94a3b8"
        onChangeText={(text) => setEmail(text)}
        value={email}
        autoCapitalize="none"
      />

      <TextInput
        className="bg-slate-800 text-white p-4 rounded-xl mb-8"
        placeholder="Password"
        placeholderTextColor="#94a3b8"
        onChangeText={(text) => setPassword(text)}
        value={password}
        secureTextEntry={true}
        autoCapitalize="none"
      />

      <TouchableOpacity
        className="bg-pink-500 p-4 rounded-xl items-center"
        disabled={loading}
        onPress={() => isSignUp ? signUpWithEmail() : signInWithEmail()}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-lg">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        className="mt-4 items-center"
        onPress={() => setIsSignUp(!isSignUp)}
      >
        <Text className="text-slate-400">
          {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
