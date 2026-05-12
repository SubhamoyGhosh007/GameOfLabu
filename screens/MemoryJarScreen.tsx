import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';
import { Image } from 'expo-image';

export default function MemoryJarScreen({ session }: { session: Session }) {
  const [memories, setMemories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [randomMemory, setRandomMemory] = useState<any>(null);

  useEffect(() => {
    fetchMemories();
  }, []);

  async function fetchMemories() {
    try {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMemories(data || []);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  }

  function pickRandomMemory() {
    if (memories.length === 0) {
      Alert.alert('The jar is empty!', 'Add some memories first.');
      return;
    }
    const random = memories[Math.floor(Math.random() * memories.length)];
    setRandomMemory(random);
  }

  return (
    <View className="flex-1 bg-slate-900 px-6 pt-20">
      <Text className="text-pink-400 text-3xl font-bold mb-8">Memory Jar</Text>

      {randomMemory ? (
        <View className="bg-slate-800 p-6 rounded-3xl mb-8 items-center">
          {randomMemory.image_url && (
            <Image
              source={{ uri: randomMemory.image_url }}
              style={{ width: '100%', height: 200, borderRadius: 16, marginBottom: 16 }}
              contentFit="cover"
            />
          )}
          <Text className="text-white text-lg text-center italic">
            "{randomMemory.content}"
          </Text>
          <TouchableOpacity
            className="mt-6 bg-pink-500/20 px-4 py-2 rounded-full"
            onPress={() => setRandomMemory(null)}
          >
            <Text className="text-pink-400">Put it back</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          className="bg-slate-800 h-64 rounded-3xl items-center justify-center border-2 border-dashed border-slate-700 mb-8"
          onPress={pickRandomMemory}
        >
          <Text className="text-slate-400 text-lg">Tap to reach into the jar 🏺</Text>
        </TouchableOpacity>
      )}

      <Text className="text-slate-500 mb-4 font-bold">All Memories</Text>
      {loading ? (
        <ActivityIndicator color="#f472b6" />
      ) : (
        <FlatList
          data={memories}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="bg-slate-800/50 p-4 rounded-xl mb-3 flex-row items-center">
               <View className="flex-1">
                  <Text className="text-white" numberOfLines={1}>{item.content}</Text>
                  <Text className="text-slate-500 text-xs">{new Date(item.created_at).toLocaleDateString()}</Text>
               </View>
               {item.image_url && <Text className="ml-2">🖼️</Text>}
            </View>
          )}
        />
      )}
    </View>
  );
}
