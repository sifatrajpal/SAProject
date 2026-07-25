export default function({eyebrow, title}: {eyebrow: string, title:string}){
    return (
        <div className=" mb-10 space-y-4 mx-3  ">
            <p className="text-orange-600 font-semibold text-2xl">{eyebrow}</p>
            <h2 className="text-5xl font-semibold  ">{title}</h2>
        </div>
    )
}