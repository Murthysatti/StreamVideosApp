import React from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {Settings, Heart, Video, Info, LogOut, User} from 'lucide-react-native';
import {authAPI} from '../services/api';
import {storage} from '../utils/storage';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({navigation}) => {
  const handleSignOut = async () => {
    try {
      await authAPI.signout();
      await storage.clearAll();
      navigation.replace('Auth');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-6">
        {/* Profile Header */}
        <View className="bg-white rounded-2xl p-6 items-center shadow-md mb-6">
          <View className="w-24 h-24 bg-purple-600 rounded-full items-center justify-center mb-4">
            <User color="#fff" size={48} />
          </View>
          <Text className="text-2xl font-bold text-gray-800 mb-2">User Profile</Text>
          <Text className="text-base text-gray-600">Manage your account</Text>
        </View>

        {/* Menu Options */}
        <View className="bg-white rounded-2xl overflow-hidden shadow-md mb-4">
          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-100">
            <Settings color="#7c3aed" size={24} className="mr-3" />
            <Text className="flex-1 text-base text-gray-800 font-medium">Settings</Text>
            <Text className="text-gray-400 text-xl">›</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-100">
            <Heart color="#ef4444" size={24} className="mr-3" />
            <Text className="flex-1 text-base text-gray-800 font-medium">Liked Videos</Text>
            <Text className="text-gray-400 text-xl">›</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4 border-b border-gray-100">
            <Video color="#10b981" size={24} className="mr-3" />
            <Text className="flex-1 text-base text-gray-800 font-medium">My Videos</Text>
            <Text className="text-gray-400 text-xl">›</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-4">
            <Info color="#3b82f6" size={24} className="mr-3" />
            <Text className="flex-1 text-base text-gray-800 font-medium">About</Text>
            <Text className="text-gray-400 text-xl">›</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          className="bg-red-600 rounded-xl p-4 flex-row items-center justify-center shadow-md"
          onPress={handleSignOut}
          activeOpacity={0.8}>
          <LogOut color="#fff" size={20} className="mr-2" />
          <Text className="text-white text-lg font-semibold">Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;
