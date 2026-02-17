import { useEffect } from "react"


function App() {


  useEffect(() => {
    async function Fetchmove() {
      try {
        const res = await fetch("https://cataas.com/cat?json=true")

        if (!res.ok)
          throw new Error("وجود ندارد");
        const data = await res.json();
        console.log(data)
      }catch(e){
        console.log(e.message)
      }

     
    }

    Fetchmove()
  }, [])

  return (
    <div></div>
  )
}

export default App
