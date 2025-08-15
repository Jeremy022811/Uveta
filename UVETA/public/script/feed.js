const postBtn = document.getElementById('postBtn');
const postsList = document.getElementById('postsList');

postBtn.addEventListener('click', () => {
  const text = document.getElementById('postText').value;
  const file = document.getElementById('postMedia').files[0];

  if (!text && !file) return alert("Escribe algo o añade un archivo");

  const postDiv = document.createElement('div');
  postDiv.classList.add('post');

  // Texto
  if (text) {
    const p = document.createElement('p');
    p.textContent = text;
    postDiv.appendChild(p);
  }

  // Imagen o video
  if (file) {
    const mediaURL = URL.createObjectURL(file);
    if (file.type.startsWith('image')) {
      const img = document.createElement('img');
      img.src = mediaURL;
      postDiv.appendChild(img);
    } else if (file.type.startsWith('video')) {
      const vid = document.createElement('video');
      vid.src = mediaURL;
      vid.controls = true;
      postDiv.appendChild(vid);
    }
  }

  // Reacciones
  const reactionsDiv = document.createElement('div');
  reactionsDiv.classList.add('reactions');

  const likeBtn = document.createElement('button');
  likeBtn.textContent = "👍 0";
  likeBtn.addEventListener('click', () => {
    let count = parseInt(likeBtn.textContent.split(' ')[1]) + 1;
    likeBtn.textContent = `👍 ${count}`;
  });

  const loveBtn = document.createElement('button');
  loveBtn.textContent = "❤️ 0";
  loveBtn.addEventListener('click', () => {
    let count = parseInt(loveBtn.textContent.split(' ')[1]) + 1;
    loveBtn.textContent = `❤️ ${count}`;
  });

  reactionsDiv.appendChild(likeBtn);
  reactionsDiv.appendChild(loveBtn);

  // Comentarios
  const commentsDiv = document.createElement('div');
  commentsDiv.classList.add('comments');

  const addCommentDiv = document.createElement('div');
  addCommentDiv.classList.add('add-comment');

  const commentInput = document.createElement('input');
  commentInput.placeholder = "Escribe un comentario...";

  const commentBtn = document.createElement('button');
  commentBtn.textContent = "Enviar";

  commentBtn.addEventListener('click', () => {
    if (commentInput.value.trim() !== "") {
      const commentP = document.createElement('div');
      commentP.classList.add('comment');
      commentP.textContent = commentInput.value;
      commentsDiv.insertBefore(commentP, addCommentDiv);
      commentInput.value = "";
    }
  });

  addCommentDiv.appendChild(commentInput);
  addCommentDiv.appendChild(commentBtn);
  commentsDiv.appendChild(addCommentDiv);

  postDiv.appendChild(reactionsDiv);
  postDiv.appendChild(commentsDiv);

  postsList.prepend(postDiv);

  document.getElementById('postText').value = '';
  document.getElementById('postMedia').value = '';
});
