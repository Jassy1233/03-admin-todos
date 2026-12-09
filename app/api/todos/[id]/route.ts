import prisma from "@/app/lib/prisma";
import { NextResponse } from "next/server";
import * as yup from "yup";

interface Segments {
    params: {
        id: string
    }
}

//Si no se maneja con promesas el Get devuelve error 500
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params //Desectructuración para acceder al ID

    const todo = await prisma.todo.findUnique({ //Se busca si el ID existe
        where: { id }
    })

    if (!!todo) { // Si existe se retorna el id
        return NextResponse.json(todo)
    } else { // Si no existe se retorna un mensaje de error
        return NextResponse.json({
            error: 'ID inválida',
            status: 404
        })
    }
}

const putSchema = yup.object({
    complete: yup.boolean().optional(),
    description: yup.string().optional(),
})

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params //Desectructuración para acceder al ID

    const todo = await prisma.todo.findUnique({ //Se busca si el ID existe
        where: { id }
    })

    if (!!todo) { // Si existe se retorna el id
        try {
            const { complete, description } = await putSchema.validate(await request.json())
            const updatedTodo = await prisma.todo.update({
                where: { id },
                data: { complete, description }
            })
            return NextResponse.json(updatedTodo)
        } catch (error) {
            return NextResponse.json(error, { status: 400 })
        }
    } else { // Si no existe se retorna un mensaje de error
        return NextResponse.json({
            error: 'ID inválida',
            status: 404
        })
    }
}

