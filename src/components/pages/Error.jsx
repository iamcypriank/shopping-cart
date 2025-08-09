import { Link } from "react-router-dom"

export default function Error({ error }){
    return <div className="px-4 text-center h-100 flex flex-col items-center justify-center">
        <h1 
        className="text-accent text-[2rem] font-[700]">Oops!</h1>
        { error 
        && <h1  
        className="text-[2rem] font-[700]"
        >{error}</h1>}

        <p 
        className="font=[700]">somethings went wrong</p>
        <p 
        className="font=[700]">go back to 
        <Link 
        className="text-btnColor"
        to="/"> home</Link></p>
    </div>
}