import "./Contact.css"

function Contact({ Img, location, nam, Maps, datew, info }){
    return (
        <>
        <div id="con">
            <div id="first">

            <img src={Img} id="imggg"></img>
            <div id="third">
                <div id = "second">
            <h1 id="loc"> &#128205; {location}</h1>

            <a href={Maps} target="_blank">View on Google Maps</a>
            </div>
            
            <h2 id="title">{nam}</h2>

            <h4 id="date">{datew}</h4>

            <h4 id="info">{info}</h4>
            </div>
            </div>
        </div>
        </>
    )
}

export default Contact