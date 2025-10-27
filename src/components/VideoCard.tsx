import React from 'react';
import {View, Text, Image, TouchableOpacity, Dimensions} from 'react-native';
import {Play} from 'lucide-react-native';
import {Video} from '../types';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 32) / 2;

interface VideoCardProps {
  video: Video;
  onPress: () => void;
}

const VideoCard: React.FC<VideoCardProps> = ({video, onPress}) => {
  const formatUploadTime = (uploadedAt: string) => {
    const date = new Date(uploadedAt);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)} hr ago`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)} day ago`;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl overflow-hidden shadow-md mb-4"
      style={{width: CARD_WIDTH}}
      onPress={onPress}
      activeOpacity={0.8}>
      {/* Thumbnail */}
      <View className="relative bg-gray-100" style={{aspectRatio: 16 / 9}}>
        <Image
          source={{
            uri: video.thumbnailUrl || 'https://via.placeholder.com/400x225',
          }}
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Play icon overlay */}
        <View className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <View className="bg-white/90 rounded-full p-2">
            <Play color="#7c3aed" size={24} fill="#7c3aed" />
          </View>
        </View>
      </View>

      {/* Details */}
      <View className="p-3">
        <Text className="text-sm font-semibold text-gray-900 mb-2" numberOfLines={2}>
          {video.title}
        </Text>

        <View className="flex-row justify-between items-center">
          <View className="bg-green-600 px-2 py-1 rounded">
            <Text className="text-white text-xs font-semibold capitalize">
              {video.category}
            </Text>
          </View>
          <Text className="text-xs text-gray-600">
            {formatUploadTime(video.uploadedAt)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default VideoCard;
