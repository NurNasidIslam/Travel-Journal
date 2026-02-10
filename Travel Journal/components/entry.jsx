export default function Entry(props){
    return(
        <div className="container">
        <article>
           <div className="image"> <img src={props.img.src} alt={props.img.alt} /></div>
           <section>
             <span>{props.country}</span>
             <a href={props.googleMap}>View on Google Maps</a>
             <h1>{props.title}</h1>
             <h2>{props.date}</h2>
             <p>{props.paragraph}</p>
           </section>
        </article>
        </div>
    )
}