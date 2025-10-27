import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {videosAPI} from '../services/api';
import {Video} from '../types';
import VideoCard from '../components/VideoCard';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    {id: 'all', label: 'All'},
    {id: 'education', label: 'Education'},
    {id: 'entertainment', label: 'Entertainment'},
    {id: 'anime', label: 'Anime'},
    {id: 'technology', label: 'Technology'},
    {id: 'gaming', label: 'Gaming'},
    {id: 'music', label: 'Music'},
    {id: 'sports', label: 'Sports'},
    {id: 'news', label: 'News'},
    {id: 'others', label: 'Others'},
  ];

  const fetchVideos = async (
    pageNum: number = 1,
    category: string = 'all',
    refresh: boolean = false,
  ) => {
    if (refresh) {
      setRefreshing(true);
    } else if (pageNum === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const params: any = {
        videoType: 'fulllength',
        page: pageNum,
        limit: 6,
      };

      if (category !== 'all') {
        params.category = category;
      }

      const response = await videosAPI.getAll(params);

      if (pageNum === 1 || refresh) {
        setVideos(response.videos);
      } else {
        setVideos(prev => [...prev, ...response.videos]);
      }

      setHasMore(response.videos.length === 6);
      setPage(pageNum);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchVideos(1, activeCategory);
  }, [activeCategory]);

  const onRefresh = useCallback(() => {
    fetchVideos(1, activeCategory, true);
  }, [activeCategory]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      fetchVideos(page + 1, activeCategory);
    }
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View className="py-5 items-center">
        <ActivityIndicator size="small" color="#7c3aed" />
        <Text className="mt-2 text-sm text-gray-600">Loading more videos...</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View className="p-10 items-center">
        <Text className="text-base text-gray-600">No videos found</Text>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Category filters */}
      <View className="bg-white border-b border-gray-200">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="p-3 gap-2">
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            className={`px-4 py-2 rounded-full mr-2 ${
              activeCategory === category.id ? 'bg-purple-600' : 'bg-gray-200'
            }`}
            onPress={() => setActiveCategory(category.id)}>
            <Text
              className={`text-sm font-semibold ${
                activeCategory === category.id ? 'text-white' : 'text-gray-600'
              }`}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
        </ScrollView>
      </View>

      {/* Videos list */}
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#7c3aed" />
          <Text className="mt-3 text-base text-gray-600">Loading videos...</Text>
        </View>
      ) : (
        <FlatList
          data={videos}
          renderItem={({item}) => (
            <VideoCard
              video={item}
              onPress={() =>
                navigation.navigate('VideoPlayer', {videoId: item._id})
              }
            />
          )}
          keyExtractor={item => item._id}
          numColumns={2}
          columnWrapperClassName="justify-between"
          contentContainerClassName="p-4"
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmpty}
        />
      )}
    </View>
  );
};

export default HomeScreen;
