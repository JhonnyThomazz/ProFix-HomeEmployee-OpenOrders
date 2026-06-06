import "./cards.css"

interface CardProps{
    title: string;
    details: string;
    imageSrc: string;
    href: string;
}
export default function Cards({ title, details, imageSrc, href}: CardProps){
    return(
        <div className="containerCard">
            <img src={imageSrc}/>
            <div className="Info">
                <h1>{title}</h1>
                <h2>{details}</h2> 
            </div>
            <div className="Button">
                    <a href={href}>Mais detalhes</a>
            </div> 
        </div>   
    )
}