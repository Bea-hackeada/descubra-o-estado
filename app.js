function loadMovies() {
    const estado = document.getElementById("estado").value
    
    fetch('https://apis.codante.io/bandeiras-dos-estados')
    .then(response => response.json()).then(data => {
        const bandeira = data.find(x => x.uf === estado)
        const url = bandeira.flag_url_rounded

        document.getElementById("img").src = url
    })
}