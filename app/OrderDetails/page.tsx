import Orderdetails from "../components/Orderdetails";
import "@/app/orders.css"

export default function Format(){
  return(
    <div className="containerOrders">
      <Orderdetails 
      title={"Formatação"} 
      date={"Dia: 11/06"} 
      details={"“Necessito de uma formatação para meu laptop. Tem alguns documentos importantes nele que preciso que fiquem salvos.”"} 
      when={"“O quanto antes possível.”"}  
      telephone={"“(15) 99999-5545.”"} 
      address={"“11111-000”"} 
      imageSrc={"/iconIT.png"}
      />
    </div>
  )

}