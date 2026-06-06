
import Cards from "./components/cards"
import "./globals.css"

export default function HomeEmployee(){
  return(
    <div className="containerHome">
      <div className="homeInfo">
        <h1>Bem vindo, NomeGenérico!</h1>
        <h3>Pedidos em aberto</h3>
      </div>
      <div className="orderCards">
        <Cards imageSrc="/iconIT.png" title={"Formatação"} details={"Dia: 11/06"} href="OrderDetails"/>
        <Cards imageSrc="/iconWIFI.png" title={"Configuração de Wi-Fi"} details={"Dia: 20/06"} href="OrderDetails/wifi"/>
        <Cards imageSrc="/iconHARDWARE.png" title={"Montagem de PC"} details={"Dia: 27/06"} href="OrderDetails/hardware"/>
      </div>
    </div>
  )

}