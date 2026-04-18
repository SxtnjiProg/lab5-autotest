import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

describe('API Integration Tests (Lab 4)', () => {

  // 1. GET - Отримання всіх записів
  describe('GET /posts', () => {
    test('має повертати статус 200 та масив постів', async () => {
      const response = await axios.get(`${BASE_URL}/posts`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
      expect(response.data.length).toBeGreaterThan(0);
    });
  });

  // 2. GET - Отримання конкретного запису
  describe('GET /posts/1', () => {
    test('має повертати конкретний пост з правильним ID', async () => {
      const response = await axios.get(`${BASE_URL}/posts/1`);
      expect(response.status).toBe(200);
      expect(response.data.id).toBe(1);
      expect(response.data).toHaveProperty('title');
    });
  });

  // 3. POST - Створення нового запису
  describe('POST /posts', () => {
    test('має успішно створювати новий пост', async () => {
      const newPost = { title: 'Lab 4', body: 'Testing API', userId: 1 };
      const response = await axios.post(`${BASE_URL}/posts`, newPost);
      expect(response.status).toBe(201);
      expect(response.data.title).toBe(newPost.title);
      expect(response.data).toHaveProperty('id');
    });
  });

  // 4. PUT - Оновлення запису
  describe('PUT /posts/1', () => {
    test('має успішно оновлювати існуючий пост', async () => {
      const updatedData = { title: 'Updated Title', body: 'Updated Body', userId: 1 };
      const response = await axios.put(`${BASE_URL}/posts/1`, updatedData);
      expect(response.status).toBe(200);
      expect(response.data.title).toBe('Updated Title');
      expect(response.data.id).toBe(1);
    });
  });

  // 5. DELETE - Видалення запису
  describe('DELETE /posts/1', () => {
    test('має повертати статус 200 при видаленні', async () => {
      const response = await axios.delete(`${BASE_URL}/posts/1`);
      expect(response.status).toBe(200);
      expect(response.config.method).toBe('delete');
    });
  });
});