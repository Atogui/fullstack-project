import type { MacroProgressBarProps } from "../types";

function MacroProgressBar({ nombre, actual, objetivo, color }: MacroProgressBarProps) {
    return(
        <div className="mb-3 max-w-sm">
            <p className="flex justify-between w-full">{nombre}</p>
            <p>Actual: {actual} / {objetivo}</p>
            <div id="barraFondo" className="bg-gray-200 w-full h-1.5">
                <div id="barraRelleno" className="h-1.5" style={{width: `${(actual/objetivo)*100}%`, backgroundColor: color }} ></div>
            </div>
        </div>
    )
}

export default MacroProgressBar