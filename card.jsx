function Produtos() {
    return (
        <div className="Cards">

            {produtos.map((produto) => (
                <div className="card" key={produto.id}>

                    <img
                        src={produto.imagem}
                        alt={produto.nome}
                    />

                    <div className="card-body">

                        <h2>{produto.nome}</h2>

                        <p>{produto.descricao}</p>

                        <span>R$ {produto.preco}</span>

                        <button>
                            Fazer pedido pelo WhatsApp
                        </button>

                    </div>

                </div>
            ))}

        </div>
    )
}