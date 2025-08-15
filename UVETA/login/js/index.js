// script/index.js
import { data } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container');
    const fragment = document.createDocumentFragment();

    // Excluimos la primera porque ya está en el HTML
    const otrasMaravillas = data.slice(1);

    otrasMaravillas.forEach(({ id, nombre, img }) => {
        const nuevoE = document.createElement("div");

        nuevoE.innerHTML = `
              <div class="e-card playing">
                <div class="container">
                    <div class="card-head">
                        <img src="${img})">
                    </div>
                    <div class="card-body">
                        <h3>${nombre}</h3>
                    </div>
                </div>
                <div class="wave"></div>
                <div class="wave"></div>
            </div>
        `;

        fragment.appendChild(nuevoE);
    });

    container.appendChild(fragment);
});
