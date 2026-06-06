import "./navbar.css"

export default function Navbar(){
    return(
        <nav>
            <img src="/profix.png"/>
            <div className="contentNav">
                <a href="/">Pedidos em aberto</a>
                <a href="">Sair</a>
            </div>
        </nav>    
    )
}