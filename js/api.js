class API {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async getPosts(query, page, limit) {
    try {
      query = query ? query : "";
      const url = `${this.baseUrl}?q=${query}&_page=${page}&_limit=${limit}`;

      const response = await fetch(url);
      console.log();

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }
}
