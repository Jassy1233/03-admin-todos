import { Metadata } from "next"
import { TapBar } from "../components"
import { cookies } from "next/headers"

export const metadata: Metadata = {
    title: 'Cookies Page',
    description: 'Manejo de Cookies'
}

export default async function CookiesPage(){

    const cookieStore = await cookies()
    const cookieTab = cookieStore.get('selectedTab')?.value ?? '1'
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col">
                <span className="text-3xl">Tabs</span>
                <TapBar currentIndex={ +cookieTab }/>
            </div>
        </div>
    )
}