"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumb (){
    const pathname= usePathname();
    const segments = pathname.split("/").filter(Boolean);

    return (
      <div className="flex items-center gap-2 text-sm">
        <Link href="/" className="hover:text-secondary-content">
          home
        </Link>

        {segments.map((segment, index) => {
          const href = "/" + segments.slice(0, index + 1).join("/");
          const isLast = index === segments.length - 1;
          const label = segment.toLowerCase();

          return (
            <span key={href} className="flex items-center gap-2">
              <span>/</span>
              {isLast ? (
                <span>{label}</span>
              ) : (
                <Link href="href" className="hover:font-bold">
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    );

}