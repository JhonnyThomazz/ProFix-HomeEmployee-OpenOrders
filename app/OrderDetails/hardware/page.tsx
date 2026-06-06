import Orderdetails from "@/app/components/Orderdetails";
import "@/app/orders.css"

export default function hardware(){
    return(
           <div className="containerOrders">
              <Orderdetails 
              title={"Montagem de PC"} 
              date={"Dia: 27/06"} 
              details={"“Queria montar um PC para jogos e trabalho, mas não tenho tanta experiência.”"} 
              when={"“Como ainda tem umas peças pra chegar, acredito que possa ficar para perto do final do mês.”"}  
              telephone={"“(15) 98776-4423.”"} 
              address={"“11231-987”"} 
              imageSrc={"/iconHARDWARE.png"}
              />
            </div>
    )
}