import type { Post } from '../types';

const API_BASE = 'http://localhost:8082/api/posts';

export class ApiService {
  private static async request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  static async getAllPosts(): Promise<Post[]> {
    return this.request<Post[]>(API_BASE);
  }

  static async getPost(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}`);
  }

  static async createPost(): Promise<Post> {
    return this.request<Post>(API_BASE, { method: 'POST' });
  }

  static async saveDraft(id: string, data: { content?: string; title?: string }): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/draft`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  static async addPlatform(id: string, platform: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/platforms?platform=${encodeURIComponent(platform)}`, {
      method: 'POST',
    });
  }

  static async removePlatform(id: string, platform: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/platforms?platform=${encodeURIComponent(platform)}`, {
      method: 'DELETE',
    });
  }

  static async moveToPending(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/pending`, { method: 'POST' });
  }

  static async schedule(id: string, scheduledAt: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/schedule?scheduledAt=${encodeURIComponent(scheduledAt)}`, {
      method: 'POST',
    });
  }

  static async publishNow(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/publish`, { method: 'POST' });
  }

  static async cancelSchedule(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/schedule`, { method: 'DELETE' });
  }

  static async reschedule(id: string, scheduledAt: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/reschedule?scheduledAt=${encodeURIComponent(scheduledAt)}`, {
      method: 'PUT',
    });
  }

  static async archive(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/archive`, { method: 'POST' });
  }

  static async restore(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/restore`, { method: 'POST' });
  }

  static async retry(id: string): Promise<Post> {
    return this.request<Post>(`${API_BASE}/${id}/retry`, { method: 'POST' });
  }

  static async deletePost(id: string): Promise<void> {
    await this.request<void>(`${API_BASE}/${id}`, { method: 'DELETE' });
  }
}