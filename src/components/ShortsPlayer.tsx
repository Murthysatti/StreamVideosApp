import React, {useState, useRef} from 'react';
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Text,
  Pressable,
} from 'react-native';
import Video from 'react-native-video';
import {ThumbsUp, ThumbsDown, Share2, Volume2, VolumeX, Play} from 'lucide-react-native';
import {Video as VideoType} from '../types';

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

interface ShortsPlayerProps {
  shorts: VideoType[];
  onLike?: (videoId: string) => void;
  onDislike?: (videoId: string) => void;
  onShare?: (video: VideoType) => void;
}

const ShortsPlayer: React.FC<ShortsPlayerProps> = ({
  shorts,
  onLike,
  onDislike,
  onShare,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [videosPlaying, setVideosPlaying] = useState<{[key: string]: boolean}>(
    {},
  );

  const onViewableItemsChanged = useRef(({viewableItems}: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const togglePlayPause = (videoId: string) => {
    setVideosPlaying(prev => ({
      ...prev,
      [videoId]: !prev[videoId],
    }));
  };

  const formatNumber = (num: number) => {
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
  };

  const renderItem = ({item, index}: {item: VideoType; index: number}) => {
    const isActive = index === activeIndex;
    const isPlaying = videosPlaying[item._id] ?? isActive;

    return (
      <Pressable
        className="bg-black"
        style={{height: SCREEN_HEIGHT, width: '100%'}}
        onPress={() => togglePlayPause(item._id)}>
        <Video
          source={{uri: item.streamUrl || item.videoUrl}}
          className="absolute inset-0"
          resizeMode="cover"
          repeat={true}
          paused={!isPlaying}
          muted={muted}
          poster={item.thumbnailUrl}
          posterResizeMode="cover"
        />

        {/* Overlay UI */}
        <View className="absolute bottom-0 left-0 right-0 p-5 flex-row justify-between items-end">
          {/* Title and description */}
          <View className="flex-1 pr-5">
            <Text className="text-white text-base font-bold mb-2 shadow-lg" numberOfLines={2}>
              {item.title}
            </Text>
            {item.description && (
              <Text className="text-white text-sm mb-1 shadow-lg" numberOfLines={2}>
                {item.description}
              </Text>
            )}
            {item.category && (
              <Text className="text-white text-xs shadow-lg">#{item.category}</Text>
            )}
          </View>

          {/* Action buttons */}
          <View className="gap-4 items-center">
            {/* Like button */}
            <TouchableOpacity
              className="items-center p-2 bg-black/30 rounded-full min-w-[50px]"
              onPress={() => onLike?.(item._id)}>
              <ThumbsUp color="#fff" size={24} />
              <Text className="text-white text-xs mt-1 font-semibold shadow-lg">
                {formatNumber(item.likes)}
              </Text>
            </TouchableOpacity>

            {/* Dislike button */}
            <TouchableOpacity
              className="items-center p-2 bg-black/30 rounded-full min-w-[50px]"
              onPress={() => onDislike?.(item._id)}>
              <ThumbsDown color="#fff" size={24} />
              <Text className="text-white text-xs mt-1 font-semibold shadow-lg">
                {formatNumber(item.dislikes)}
              </Text>
            </TouchableOpacity>

            {/* Share button */}
            <TouchableOpacity
              className="items-center p-2 bg-black/30 rounded-full min-w-[50px]"
              onPress={() => onShare?.(item)}>
              <Share2 color="#fff" size={24} />
              <Text className="text-white text-xs mt-1 font-semibold shadow-lg">
                Share
              </Text>
            </TouchableOpacity>

            {/* Mute/Unmute button */}
            <TouchableOpacity
              className="items-center p-2 bg-black/30 rounded-full min-w-[50px]"
              onPress={() => setMuted(!muted)}>
              {muted ? <VolumeX color="#fff" size={24} /> : <Volume2 color="#fff" size={24} />}
            </TouchableOpacity>
          </View>
        </View>

        {/* Play/Pause indicator */}
        {!isPlaying && (
          <View className="absolute inset-0 justify-center items-center">
            <View className="bg-black/40 rounded-full p-4">
              <Play color="#fff" size={48} fill="#fff" />
            </View>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <FlatList
      data={shorts}
      renderItem={renderItem}
      keyExtractor={item => item._id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      decelerationRate="fast"
      snapToInterval={SCREEN_HEIGHT}
      snapToAlignment="start"
    />
  );
};

export default ShortsPlayer;
