'use client'

import { Todo } from "@/app/generated/prisma/client"
import { TodoItem } from "./TodoItem"
//import * as api from '../helpers/todos'
import { useRouter } from "next/navigation"
import { toggleTodo } from "../actions/todo-actions"

interface Props {
    todos?: Todo[],
}

export const TodoGrid = ({ todos = [] }: Props) => {
    const router = useRouter()

    //const toggleTodo = async(id: string, complete: boolean) => {
      //  await api.updateTodo(id, complete)
        
        //router.refresh()
    //}

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {
                todos.map(todo => (
                    <TodoItem key={todo.id} todo={todo} toggleTodo={ toggleTodo }/>
                ))
            }
        </div>
    )
}