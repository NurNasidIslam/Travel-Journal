import Entry from "./components/entry"
import Header from "./components/header"
import data from "./data"

export default function App(){
    const entryElements = data.map(entry => {
        return(
            <Entry
                key={entry.id}
                {...entry}
            />
        )
    })
    return(
        <>
        <Header/>
        <main>
            {entryElements}
        </main>
        </>
    )
}