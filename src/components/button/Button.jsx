export default function Button({  children , onClick }){
    

    return <><button 
    className="flex justify-center text-[.875rem]  gap-1 px-[1em] py-[.5em] bg-black text-white rounded-md w-full"
    onClick={(e)=>{
        e.preventDefault();
        onClick();
    }} >{children}
    </button></>
}