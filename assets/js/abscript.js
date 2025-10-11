document.addEventListener('DOMContentLoaded', () => {
    const carregarComponente = (caminhoDoArquivo, idDoElemento) => {
        fetch(caminhoDoArquivo)
        .then(response => {
            return response.text()
        })
        .then( html => {
            const placeholder = document.getElementById(idDoElemento)

            placeholder.innerHTML = html
        })
        .catch(error => {
            console.error('Erro ao carregar o componente:', error)
        })
    }

    carregarComponente('_header.html', 'header-placeholder')
    carregarComponente('_footer.html', 'footer-placeholder')
})