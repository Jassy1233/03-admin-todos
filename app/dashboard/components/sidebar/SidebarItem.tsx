'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JSX } from 'react/jsx-runtime';

interface Props {
    title: string,
    img: JSX.Element,
    path: string,
}
    

export const SidebarItem = ({title, img, path}: Props) => {
    const pathName = usePathname()
    return (
        <div className="text-white bg-gradient-to-r from-sky-600 to-cyan-400">
            
                {/* TODO: src/components <SidebarItem /> */}
                
                {/* Active className: text-white bg-gradient-to-r from-sky-600 to-cyan-400 */}
                <li>
                    <Link href={path }className="relative px-4 py-3 flex items-center space-x-4 rounded-xl text-white bg-gradient-to-r from-sky-600 to-cyan-400">
                        {img}
                        <span className="-mr-1 font-medium">{title}</span>
                    </Link>
                </li>
            
        </div>
    )
}