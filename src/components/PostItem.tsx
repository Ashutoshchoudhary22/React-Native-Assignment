import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Post } from '../types';

interface PostItemProps {
  post: Post;
  onPress: (post: Post) => void;
}

export const PostItem: React.FC<PostItemProps> = ({ post, onPress }) => {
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
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(post)}
      activeOpacity={0.8}
    >
      <View style={[styles.gradientAccent, { backgroundColor: color1 }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: `${color1}15` }]}>
            <Text style={[styles.badgeText, { color: color1 }]}>
              #{post.id}
            </Text>
          </View>
          <View style={[styles.userBadge, { backgroundColor: `${color2}15` }]}>
            <Text style={[styles.userBadgeText, { color: color2 }]}>
              👤 {post.userId}
            </Text>
          </View>
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {post.body}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.readMore}>Read more →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  gradientAccent: {
    width: 4,
    height: '100%',
  },
  content: {
    flex: 1,
    padding: 18,
  },
  header: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  userBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  userBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 10,
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  body: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 14,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  readMore: {
    fontSize: 13,
    fontWeight: '600',
    color: '#667eea',
    letterSpacing: 0.3,
  },
});

