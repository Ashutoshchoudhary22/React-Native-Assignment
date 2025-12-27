import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { apiService } from '../services/api';
import { PostWithUser } from '../types';
import { ErrorState } from '../components/ErrorState';
import { RootStackParamList } from '../navigation/types';

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;
type DetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Detail'
>;

export const DetailScreen: React.FC = () => {
  const route = useRoute<DetailScreenRouteProp>();
  const navigation = useNavigation<DetailScreenNavigationProp>();
  const { postId } = route.params;

  const [post, setPost] = useState<PostWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPost();
  }, [postId]);

  useEffect(() => {
    if (post) {
      navigation.setOptions({
        title: post.title.length > 30 
          ? `${post.title.substring(0, 30)}...` 
          : post.title,
      });
    }
  }, [post, navigation]);

  const loadPost = async () => {
    try {
      setLoading(true);
      setError(null);
      const postData = await apiService.getPostWithUser(postId);
      setPost(postData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load post details'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#667eea" />
            <Text style={styles.loadingText}>Loading post details...</Text>
            <Text style={styles.loadingSubtext}>Please wait a moment</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorState message={error} onRetry={loadPost} />
      </SafeAreaView>
    );
  }

  if (!post) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorState message="Post not found" />
      </SafeAreaView>
    );
  }

  const gradientColors = [
    ['#667eea', '#764ba2'],
    ['#f093fb', '#f5576c'],
    ['#4facfe', '#00f2fe'],
    ['#43e97b', '#38f9d7'],
    ['#fa709a', '#fee140'],
  ];
  const colorIndex = post.id % gradientColors.length;
  const [color1, color2] = gradientColors[colorIndex];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { borderLeftColor: color1 }]}>
          <View style={styles.badgeContainer}>
            <View style={[styles.badge, { backgroundColor: `${color1}15` }]}>
              <Text style={[styles.badgeText, { color: color1 }]}>
                Post #{post.id}
              </Text>
            </View>
            <View style={[styles.badge, { backgroundColor: `${color2}15` }]}>
              <Text style={[styles.badgeText, { color: color2 }]}>
                User #{post.userId}
              </Text>
            </View>
          </View>
          <Text style={styles.title}>{post.title}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>📄</Text>
            <Text style={styles.sectionTitle}>Content</Text>
          </View>
          <Text style={styles.body}>{post.body}</Text>
        </View>

        {post.user && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>👤</Text>
              <Text style={styles.sectionTitle}>Author Information</Text>
            </View>
            <View style={styles.userCard}>
              <View style={styles.userHeader}>
                <View style={[styles.avatar, { backgroundColor: color1 }]}>
                  <Text style={styles.avatarText}>
                    {post.user.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{post.user.name}</Text>
                  <Text style={styles.userUsername}>@{post.user.username}</Text>
                </View>
              </View>
              <View style={styles.userDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>📧</Text>
                  <Text style={styles.userDetail}>{post.user.email}</Text>
                </View>
                {post.user.phone && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>📞</Text>
                    <Text style={styles.userDetail}>{post.user.phone}</Text>
                  </View>
                )}
                {post.user.website && (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>🌐</Text>
                    <Text style={styles.userDetail}>{post.user.website}</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingCard: {
    backgroundColor: '#fff',
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#667eea',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: '#1f2937',
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  loadingSubtext: {
    marginTop: 6,
    fontSize: 14,
    color: '#6b7280',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: '#667eea',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1f2937',
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  section: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#f3f4f6',
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    letterSpacing: -0.3,
  },
  body: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 26,
    letterSpacing: 0.1,
  },
  userCard: {
    marginTop: 8,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  userUsername: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  userDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailIcon: {
    fontSize: 18,
    marginRight: 12,
    width: 24,
  },
  userDetail: {
    fontSize: 15,
    color: '#4b5563',
    lineHeight: 22,
    flex: 1,
  },
});

