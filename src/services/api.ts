import { Post, User, PostWithUser } from '../types';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

class ApiService {
  private async fetchData<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(
        error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred'
      );
    }
  }

  async getPosts(): Promise<Post[]> {
    return this.fetchData<Post[]>('/posts');
  }

  async getPostById(id: number): Promise<Post> {
    return this.fetchData<Post>(`/posts/${id}`);
  }

  async getUserById(id: number): Promise<User> {
    return this.fetchData<User>(`/users/${id}`);
  }

  async getPostWithUser(id: number): Promise<PostWithUser> {
    try {
      const post = await this.getPostById(id);
      const user = await this.getUserById(post.userId);
      return { ...post, user };
    } catch (error) {
      throw error;
    }
  }
}

export const apiService = new ApiService();

