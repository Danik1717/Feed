const api = new API("https://jsonplaceholder.typicode.com/posts");
const ui = new UI();
const app = new App(api, ui);

app.init();
