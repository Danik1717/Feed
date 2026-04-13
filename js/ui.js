class UI {
  constructor() {
    this.searchBtn = document.querySelector("#search-btn");
    this.searchInput = document.querySelector("#search-input");
    this.postsContainer = document.querySelector("#posts-container");
    this.loader = document.querySelector("#loader");
    this.sentinel = document.querySelector("#sentinel");
  }

  renderPosts(posts) {
    const html = posts
      .map(
        (post) => `
            <div class="post-card">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `,
      )
      .join("");

    this.postsContainer.insertAdjacentHTML("beforeend", html);
  }

  clearPosts() {
    this.postsContainer.innerHTML = "";
  }

  showLoader() {
    this.loader.style.display = "flex";
  }

  hideLoader() {
    this.loader.style.display = "none";
  }

  showMessage(message) {
    this.postsContainer.innerHTML = `<div class="message"><h3 style="text-align: center;">${message}</h3></div>`;
  }

  bindSearchEvent(handler) {
    this.searchBtn.addEventListener("click", () =>
      handler(this.searchInput.value),
    );
    this.searchInput.addEventListener("input", (e) => handler(e.target.value));
  }
}
