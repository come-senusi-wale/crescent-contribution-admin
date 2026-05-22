'use client'

// import Navbar from "@/component/navbar";
import { useAdminAuth } from "@/hook/useAdminAuth";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const { loading } = useAdminAuth()

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Checking admin access...
      </div>
    )
  }
  
  return (
    <>
      {/* <Navbar /> */}
      {children}
    </>
  );
}
