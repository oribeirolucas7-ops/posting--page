class ApiService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  post(endpoint, data) {
    return fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    }).then(response => response.json());
  }

  get(endpoint) {
    return fetch(`${this.baseUrl}${endpoint}`)
      .then(response => response.json());
  }
}

const api = new ApiService("https://jsonplaceholder.typicode.com");

const formPost = document.querySelector("#form-post");
const titulo = document.querySelector("#titulo");
const conteudo = document.querySelector("#conteudo");

const tituloRenderizar = document.querySelector("#renderizador-titulo");
const conteudoRenderizar = document.querySelector("#renderizador-conteudo");

formPost.addEventListener("submit", event => {
  event.preventDefault();

  const data = {
    title: titulo.value,
    body: conteudo.value,
    userId: 1
  };

  api.post("/posts", data)
    .then(response => {
      renderPost(response);
      formPost.reset();
    })
    .catch(error => {
      console.error("Erro ao criar post:", error);
    });
});

function renderPost(post) {
  tituloRenderizar.innerHTML = post.title;
  conteudoRenderizar.innerHTML = post.body;
}
