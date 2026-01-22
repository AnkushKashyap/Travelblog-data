import Top from "./Top.jsx"
import Contact from "./Contact.jsx"
import data from "./data.js"

function App() {
    const Entryvalue = data.map((entry) => {
      return(
      
        <Contact

        Img = {entry.img.src}
        location = {entry.location}
        nam = {entry.name}
        Maps = {entry.map}
        datew = {entry.date}
        info = {entry.info}
        />)
   
    })

    return(
      <main>
        <Top/>
        {Entryvalue}
      </main>
    )
}

export default App
