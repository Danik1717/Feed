class App {
  constructor(api, ui) {
    this.api = api;
    this.ui = ui;
    this.currentPage = 1;
    this.limit = 10;
    this.currentSearch = "";
    this.isLoading = false;
    this.hasMore = true;
  }

  async init() {
    const debouncedSearch = debounce((query) => this.handleSearch(query), 300);
    this.ui.bindSearchEvent(debouncedSearch);

    this.setupObserver();
    await this.loadPosts();
  }

  async handleSearch(query) {
    const trimmed = query.trim();
    if (this.currentSearch === trimmed) return;

    this.currentSearch = trimmed;
    this.currentPage = 1;
    this.hasMore = true;
    this.ui.clearPosts();
    await this.loadPosts();
  }

  async loadPosts() {
    if (this.isLoading || !this.hasMore) return;

    this.isLoading = true;
    this.ui.showLoader();

    try {
      await delay(500);
      const posts = await this.api.getPosts(
        this.currentSearch,
        this.currentPage,
        this.limit,
      );
      this.ui.hideLoader();

      if (!posts || posts.length === 0) {
        this.hasMore = false;
        if (this.currentPage === 1) this.ui.showMessage("Посты не найдены");
        return;
      }

      this.ui.renderPosts(posts);
      this.currentPage++;

      if (posts.length < this.limit) this.hasMore = false;
    } catch (error) {
      this.ui.hideLoader();
      this.ui.showMessage("Server connection error");
    } finally {
      this.isLoading = false;
    }
  }

  setupObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.isLoading && this.hasMore) {
          this.loadPosts();
        }
      }
    );

    observer.observe(this.ui.sentinel);
  }
}
