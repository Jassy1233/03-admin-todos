"use server"
import { Todo } from "@/app/generated/prisma/client"

export const updateTodo = async(id: string, complete: boolean): Promise<Todo> => {
    const body = {complete}
    const todo = await fetch(`http://localhost:3000/api/todos/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
        headers:{
            'Content-type': 'application/json'
        }
    }).then(res => res.json())
    console.log(todo);

    return todo
}

export const createTodo = async(description: string): Promise<Todo> => {
    const body = {description}
    const todo = await fetch(`http://localhost:3000/api/todos/`, {
        method: 'POST',
        body: JSON.stringify(body),
        headers:{
            'Content-type': 'application/json'
        }
    }).then(res => res.json())
    console.log(todo);

    return todo
}

export const eliminarTodo = async(): Promise<void> => {
    await fetch(`http://localhost:3000/api/todos/`, {
        method: 'DELETE',
        headers:{
            'Content-type': 'application/json'
        }
    }).then(res => res.json())
}