import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';

export default function SettingsScreen({ session }: { session: Session }) {
  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) Alert.alert('Error signing out', error.message);
  }

  return (
    <View className="flex-1 bg-slate-900 px-6 pt-20">
      <Text className="text-pink-400 text-3xl font-bold mb-8">Settings</Text>

      <View className="bg-slate-800 p-6 rounded-3xl mb-8">
        <Text className="text-slate-400 text-sm mb-1">Signed in as</Text>
        <Text className="text-white text-lg font-bold mb-4">{session.user.email}</Text>
        
        <View className="h-[1px] bg-slate-700 w-full mb-4" />

        <TouchableOpacity
          className="bg-red-500/10 p-4 rounded-xl items-center"
          onPress={handleSignOut}
        >
          <Text className="text-red-500 font-bold">Sign Out</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-slate-500 text-center italic">
        Made with 💖 for two.
      </Text>
    </View>
  );
}
