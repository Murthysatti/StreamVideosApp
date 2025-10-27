import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, ActivityIndicator, TouchableOpacity} from 'react-native';
import {ThumbsUp, ThumbsDown, Share2} from 'lucide-react-native';
import {videosAPI} from '../services/api';
import {Video} from '../types';
import VideoPlayer from '../components/VideoPlayer';

interface VideoPlayerScreenProps {
  route: any;
  navigation: any;
}

const VideoPlayerScreen: React.FC<VideoPlayerScreenProps> = ({route, navigation}) => {
  const {videoId} = route.params;
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  useEffect(() => {
    fetchVideo();
  }, [videoId]);

  const fetchVideo = async () => {
    setLoading(true);
    try {
      const response = await videosAPI.getById(videoId);
      setVideo(response.video);
    } catch (error) {
      console.error('Error fetching video:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!video) return;
    try {
      await videosAPI.react(video._id, 'like');
      setVideo(prev => (prev ? {...prev, likes: prev.likes + 1} : null));
      setLiked(true);
      setDisliked(false);
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  const handleDislike = async () => {
    if (!video) return;
    try {
      await videosAPI.react(video._id, 'dislike');
      setVideo(prev => (prev ? {...prev, dislikes: prev.dislikes + 1} : null));
      setDisliked(true);
      setLiked(false);
    } catch (error) {
      console.error('Error disliking video:', error);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <ActivityIndicator size="large" color="#fff" />
        <Text className="mt-4 text-base text-white">Loading video...</Text>
      </View>
    );
  }

  if (!video) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <Text className="text-base text-white">Video not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <ScrollView>
        {/* Video Player */}
        <VideoPlayer
          videoUrl={video.streamUrl || video.videoUrl}
          poster={video.thumbnailUrl}
        />

        {/* Video Info */}
        <View className="bg-white p-4">
          <Text className="text-xl font-bold text-gray-900 mb-2">{video.title}</Text>

          {video.category && (
            <View className="flex-row mb-3">
              <View className="bg-green-600 px-3 py-1 rounded-full">
                <Text className="text-white text-sm font-semibold capitalize">
                  {video.category}
                </Text>
              </View>
            </View>
          )}

          {video.description && (
            <Text className="text-base text-gray-700 mb-4">{video.description}</Text>
          )}

          {/* Action Buttons */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              className={`flex-1 flex-row items-center justify-center py-3 rounded-xl ${
                liked ? 'bg-purple-600' : 'bg-gray-200'
              }`}
              onPress={handleLike}>
              <ThumbsUp
                color={liked ? '#fff' : '#374151'}
                size={20}
                fill={liked ? '#fff' : 'none'}
                className="mr-2"
              />
              <Text className={`font-semibold ${liked ? 'text-white' : 'text-gray-700'}`}>
                {formatNumber(video.likes)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`flex-1 flex-row items-center justify-center py-3 rounded-xl ${
                disliked ? 'bg-purple-600' : 'bg-gray-200'
              }`}
              onPress={handleDislike}>
              <ThumbsDown
                color={disliked ? '#fff' : '#374151'}
                size={20}
                fill={disliked ? '#fff' : 'none'}
                className="mr-2"
              />
              <Text className={`font-semibold ${disliked ? 'text-white' : 'text-gray-700'}`}>
                {formatNumber(video.dislikes)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 flex-row items-center justify-center py-3 bg-gray-200 rounded-xl">
              <Share2 color="#374151" size={20} className="mr-2" />
              <Text className="font-semibold text-gray-700">Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default VideoPlayerScreen;
