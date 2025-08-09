export default function SimpleButton({children, onClick, className,ariaLabel  }){
    return <button
    aria-label={ariaLabel}
    className={`${className}`}
    onClick={onClick}>
        {children}
    </button>

}