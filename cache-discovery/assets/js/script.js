async function init() {
    const reponse = await fetch(`${baseURL}/cache-control`);
    const content = await reponse.json();
    document.querySelector('#content').textContent = content.random;
}

document.addEventListener('DOMContentLoaded', init);
