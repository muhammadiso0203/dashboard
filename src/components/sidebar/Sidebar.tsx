"use client";
import { PATH } from "@/static";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo } from "react";

const Sidebar = () => {
  const path = usePathname();
  const active = (pathname: string) => {
    return path == pathname ? "text-red-500" : "";
  };
  return (
    <div className="w-[250px] h-screen overflow-auto bg-slate-900 p-4 text-white">
      <h2>Dashboard</h2>
      <ul className="my-10">
        {PATH?.map((item: any) => (
          <li key={item.id}>
            <Link className={`${active(item.path)}`} href={item.path}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(Sidebar);
