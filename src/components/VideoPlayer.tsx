import React, {useState} from 'react';
import {View, ActivityIndicator, Text} from 'react-native';
import Video from 'react-native-video';

interface VideoPlayerProps {
  videoUrl: string;
  onEnd?: () => void;
  controls?: boolean;
  style?: any;
  resizeMode?: 'contain' | 'cover' | 'stretch';
  poster?: string;
  paused?: boolean;
  muted?: boolean;
  repeat?: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  onEnd,
  controls = true,
  style,
  resizeMode = 'contain',
  poster,
  paused = false,
  muted = false,
  repeat = false,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View className="w-full bg-black" style={[{aspectRatio: 16 / 9}, style]}>
      <Video
        source={{uri: videoUrl}}
        className="flex-1"
        controls={controls}
        resizeMode={resizeMode}
        onLoad={() => setLoading(false)}
        onError={e => {
          console.error('Video error:', e);
          setLoading(false);
          setError(true);
        }}
        onEnd={onEnd}
        paused={paused}
        muted={muted}
        repeat={repeat}
        poster={poster}
        posterResizeMode="cover"
      />

      {loading && (
        <View className="absolute inset-0 justify-center items-center bg-black">
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      {error && (
        <View className="absolute inset-0 justify-center items-center bg-black">
          <Text className="text-white text-base">Failed to load video</Text>
        </View>
      )}
    </View>
  );
};

export default VideoPlayer;
