import Orderdetails from "@/app/components/Orderdetails";
import "@/app/orders.css"

export default function wifi(){
    return(
        <div className="containerOrders">
            <Orderdetails 
            title={"Configuração de Wi-Fi"} 
            date={"Dia: 20/06"} 
            details={"“Preciso de uma configuração para uma rede Wi-Fi de nível empresarial.”"} 
            when={"“Ainda temos outras questões para resolver, portanto para daqui cerca de quinze dias devem bastar.”"}  
            telephone={"“(15) 99889-5585.”"} 
            address={"“1212-010”"} 
            imageSrc={"/iconWIFI.png"}
            />
        </div>
    )
}