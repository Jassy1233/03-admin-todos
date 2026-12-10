//export const dynamic = 'force-dynamic'
//export const revalidate = 0;

import prisma from "@/app/lib/prisma"
import { TodoGrid } from "@/app/todos"
import { NewTodo } from "@/app/todos/components/NewTodo"
import { Suspense } from "react"


async function TodosList() {
    const todos = await prisma.todo.findMany({
        orderBy: { description: 'asc' }
    })

    return <TodoGrid todos={todos} />
}

export default function ServerTodosPage() {
    return (
        <div>
            <span className="text-3xl mb-10">Server Actions</span>
            <div className="w-full px-3 mx-5 mb-5">
                <NewTodo />
            </div>

            <Suspense fallback={<p>Cargando tareas...</p>}>
                <TodosList />
            </Suspense>
        </div>
    )
}
