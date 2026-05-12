import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import LottieView from 'lottie-react-native';
import * as Haptics from 'expo-haptics';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';
import labuAnimation from '../assets/labu.json';

export default function HomeScreen({ session }: { session: Session }) {
  const [profile, setProfile] = useState<any>(null);
  const [isNudged, setIsNudged] = useState(false);

  useEffect(() => {
    if (session) {
      getProfile();
      subscribeToPings();
    }
  }, [session]);

  async function getProfile() {
    try {
      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, avatar_url, labu_status, partner_id`)
        .eq('id', session.user.id)
        .single();

      if (error && status !== 406) throw error;
      if (data) setProfile(data);
    } catch (error: any) {
      console.log('Error fetching profile:', error.message);
    }
  }

  function subscribeToPings() {
    const channel = supabase
      .channel('pings')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'pings',
          filter: `receiver_id=eq.${session.user.id}`,
        },
        (payload) => {
          console.log('Nudge received!', payload);
          triggerNudgeEffect();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }

  function triggerNudgeEffect() {
    setIsNudged(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    // Reset effect after 3 seconds
    setTimeout(() => {
      setIsNudged(false);
    }, 3000);
  }

  async function sendNudge() {
    if (!profile?.partner_id) {
      Alert.alert('No partner linked yet!', 'Ask your partner to join and link your accounts.');
      return;
    }

    const { error } = await supabase.from('pings').insert({
      sender_id: session.user.id,
      receiver_id: profile.partner_id,
      ping_type: 'heart',
    });

    if (error) {
      Alert.alert('Nudge failed', error.message);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }

  return (
    <View className="flex-1 bg-slate-900 items-center justify-around py-20">
      <View className="items-center">
        <Text className="text-pink-300 text-lg">Hello, {profile?.username || 'Labu User'}</Text>
        <Text className="text-slate-500 text-sm">Our connection is {isNudged ? 'EXPLODING!' : 'glowing'}</Text>
      </View>

      <View className="w-64 h-64 items-center justify-center">
        <LottieView
          autoPlay
          style={{
            width: isNudged ? 300 : 200,
            height: isNudged ? 300 : 200,
          }}
          source={labuAnimation}
          speed={isNudged ? 2 : 1}
        />
        {isNudged && (
          <View className="absolute">
             <Text className="text-4xl">💖</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        className="bg-pink-500 w-32 h-32 rounded-full items-center justify-center shadow-lg shadow-pink-500/50 active:scale-95"
        onPress={sendNudge}
      >
        <Text className="text-white font-bold text-xl">Nudge</Text>
      </TouchableOpacity>
    </View>
  );
}
