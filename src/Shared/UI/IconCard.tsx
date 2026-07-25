export default function     IconCard({ layout = "title-first", title, icon, description, link }: { layout?: "icon-first" | "title-first"; link?: string; description: string; icon: string; title: string }) {
  return (
    <div className="border-t border-gray-200 pt-9 pb-9 lg:border-r lg:border-slate-200 flex flex-col items-center">
      {layout === "icon-first" ? (
        <>
          <img src={icon} alt="" className="w-10 h-10 mb-4" />
          <h4 className="text-2xl font-medium mb-2">{title}</h4>
        </>
      ) : (
        <>
          <h4 className="text-3xl   font-medium mb-4 px-2 py-2">{title}</h4>
          <img src={icon} alt="" className="w-10 h-10 mb-2 " />
        </>
      )}
      <p className="text-gray-500 py-2 text-sm px-12">{description}</p>
      {link && (
        <a href={link} className="text-sm font-semibold mt-2 inline-block ">
          Learn More
        </a>
      )}
    </div>
  );
}