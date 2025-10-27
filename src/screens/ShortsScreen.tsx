import React, {useEffect, useState} from 'react';
import {View, ActivityIndicator, Text} from 'react-native';
import {videosAPI} from '../services/api';
import {Video} from '../types';
import ShortsPlayer from '../components/ShortsPlayer';

interface ShortsScreenProps {
  navigation: any;
}

const ShortsScreen: React.FC<ShortsScreenProps> = ({navigation}) => {
  const [shorts, setShorts] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShorts();
  }, []);

  const fetchShorts = async () => {
    setLoading(true);
    try {
      const response = await videosAPI.getAll({
        videoType: 'shorts',
        page: 1,
        limit: 10,
      });
      setShorts(response.videos);
    } catch (error) {
      console.error('Error fetching shorts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (videoId: string) => {
    try {
      await videosAPI.react(videoId, 'like');
      setShorts(prev =>
        prev.map(video =>
          video._id === videoId ? {...video, likes: video.likes + 1} : video,
        ),
      );
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  const handleDislike = async (videoId: string) => {
    try {
      await videosAPI.react(videoId, 'dislike');
      setShorts(prev =>
        prev.map(video =>
          video._id === videoId
            ? {...video, dislikes: video.dislikes + 1}
            : video,
        ),
      );
    } catch (error) {
      console.error('Error disliking video:', error);
    }
  };

  const handleShare = (video: Video) => {
    console.log('Share video:', video.title);
    // TODO: Implement share functionality
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <ActivityIndicator size="large" color="#fff" />
        <Text className="mt-4 text-base text-white">Loading shorts...</Text>
      </View>
    );
  }

  if (shorts.length === 0) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <Text className="text-base text-white">No shorts available</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <ShortsPlayer
        shorts={shorts}
        onLike={handleLike}
        onDislike={handleDislike}
        onShare={handleShare}
      />
    </View>
  );
};

export default ShortsScreen;
