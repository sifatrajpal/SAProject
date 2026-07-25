// components/PageLoader.tsx
export default function PageLoader() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-white">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
    </div>
  );
}