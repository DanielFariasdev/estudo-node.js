
const acervo = [
    { titulo : "A manga com sal", autor : "Daniel ", ano : 2000, paginas : 300, disponivel : true },
    {titulo : "O leite da manga", autor : "Danielo ", ano : 2004, paginas : 300, disponivel : true },
    {titulo : "O leite estava azedo", autor : "Daniele ", ano : 2005, paginas : 300, disponivel : false },
    {titulo : "Comi e acabei morrendo", autor : "Danielovisk ", ano : 2015, paginas : 300, disponivel : false },
    {titulo : "    CEÚ     ", autor : "DanDEATH ", ano : 2054, paginas : 300, disponivel : true },
    ]

    function listarlivros(acervo) {
        acervo.forEach((livro) => {
            console.log(`${livro.titulo} - ${livro.autor}`);})  
        };

    function livrosdisponiveis(acervo){
       return acervo.filter((livro) => livro.disponivel === true)
        }
    
        function buscarportitulo(acervo, titulo) {
            const termo = titulo.toLowerCase();
            const livroencontrado = acervo.find((livro) => livro.titulo.toLowerCase().includes(termo));
            return livroencontrado || "Livro nao encontrado";
        }
        
        function gerarresumo(acervo) {
           return acervo.map((livro) => {
                    const status = livro.disponivel ? "disponivel" : "indiponivel";
                    return `(${status} ${livro.titulo} ${livro.ano})`;
                });
            }
        function estatisticas(acervo){
            const totallivros = acervo.length;
            const livrosdisponiveis = acervo.filter (livro => livro.disponivel).length;
            const mediapaginas = acervo.reduce((soma , livro) => soma + livro.paginas, 0) / totallivros;
            const maisantigo = acervo.sort((a, b) => a.ano - b.ano)[0].titulo;
            const maisrecent = acervo.sort((a, b) => b.ano - a.ano)[0].titulo;
            return {
                totallivros,
                livrosdisponiveis,
                mediapaginas,
                maisantigo,
                maisrecent
            }
        }
listarlivros(acervo)
console.log(livrosdisponiveis(acervo));
console.log(buscarportitulo(acervo, "comi"));
console.log(gerarresumo(acervo));
console.log(estatisticas(acervo));
        