import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VENA CAFE · AI Operations Lab", description: "Mô phỏng vận hành quán cà phê và kiểm chứng mini model trên nghiệp vụ điều phối đơn hàng.", applicationName: "VENA CAFE AI Lab" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
