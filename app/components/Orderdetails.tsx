'use client'

import "./Orderdetails.css"
import Swal from "sweetalert2";

interface orderProps{
    title: string;
    date: string;
    details: string;
    when: string;
    telephone: string;
    address: string;
    imageSrc: string;
}
const Contato = () => {
    Swal.fire({
      title: "Tudo certo!",
      text: "Uma mensagem foi enviada ao telefone do cliente!",
      icon: "success",
      timer: 1500,
      showConfirmButton: false
    });
  };

export default function orderdetails({title, date, details, when, telephone, address, imageSrc} : orderProps){
    return(
        <div className="containerDetails">
            <a href="/"><img className="goBack" src="/goback.png"/></a>
            <div className="headerOrder">
                <img src={imageSrc}/>
                <div className="headerInfo">
                    <h1>{title}</h1>
                    <h2>{date}</h2>
                    <p onClick={Contato}>Entrar em contato</p>
                </div>
            </div>
            <div className="orderInfo">
                <h1>Detalhes do serviço</h1>
                <label>Detalhes do pedido</label>
                <h2>{details}</h2>
                <label>Para quando?</label>
                <h2>{when}</h2>
                <label>Telefone para contato</label>
                <h2>{telephone}</h2>
                <label>Endereço (CEP)</label>
                <h2>{address}</h2>
            </div>
        </div>
    )
}