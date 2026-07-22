
import { Link } from "react-router-dom";
export default function PageHeader({ title, breadcrumb }: { title: React.ReactNode, breadcrumb: string }) {
  return (
    <div className="text-white flex justify-center items-center text-4xl font-semibold pb-8 h-122 text-center">
      <div className="space-y-5">

        {title}
        <div className="text-lg font-semibold pb-1 mt-4">
          <div className="inline-block border-b border-white pb-1">
            <Link to="/" className="hover:underline">Home</Link> / <span className="font-semibold">{breadcrumb}</span>
          </div>
        </div>
      </div>
    </div>
  );
}