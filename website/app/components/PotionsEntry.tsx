import { ReactNode } from "react"

type PotionsEntryProps = {
    title: string
    category: string
    children: ReactNode
}

export default function PotionsEntry(props: PotionsEntryProps) {
    return (
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm mx-4 my-8">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-sky-800">{props.title}</h3>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-300">
                        {props.category}
                </span>
                
            </div>
            <div className=" text-xl italic text-slate-500">
                {props.children}
            </div>
        </div>
    )
}