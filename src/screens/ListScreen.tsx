import React, { useEffect, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { Post } from '../types';
import { PostItem } from '../components/PostItem';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { SearchBar } from '../components/SearchBar';
import { RootStackParamList } from '../navigation/types';

type ListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'List'
>;

export const ListScreen: React.FC = () => {
  const navigation = useNavigation<ListScreenNavigationProp>();
  const { posts, state, error, searchQuery, fetchPosts, setSearchQuery, refreshPosts } = useApp();

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) {
      return posts;
    }
    const query = searchQuery.toLowerCase();
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  const handleItemPress = (post: Post) => {
    navigation.navigate('Detail', { postId: post.id });
  };

  const renderItem = ({ item }: { item: Post }) => (
    <PostItem post={item} onPress={handleItemPress} />
  );

  const renderContent = () => {
    if (state === 'loading' && posts.length === 0) {
      return <LoadingState />;
    }

    if (state === 'error' && posts.length === 0) {
      return <ErrorState message={error?.message || 'Unknown error'} onRetry={fetchPosts} />;
    }

    if (filteredPosts.length === 0) {
      return (
        <EmptyState
          message={
            searchQuery
              ? `No posts match "${searchQuery}"`
              : 'No posts available'
          }
        />
      );
    }

    return (
      <FlatList
        data={filteredPosts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={state === 'loading' && posts.length > 0}
            onRefresh={refreshPosts}
            tintColor="#007AFF"
          />
        }
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <View style={styles.content}>{renderContent()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 24,
  },
});

