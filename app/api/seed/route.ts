import prisma from '@/app/lib/prisma'
import { NextResponse, NextRequest } from 'next/server'

export async function GET(request: Request) {

    //Purgar db
    await prisma.todo.deleteMany() //Delete masivo
    //Inserción básica :
    //const todo = await prisma.todo.create({
      //  data: { description: 'Piedra del alma', complete: true }
    //})

    await prisma.todo.createMany({
        data: [
            { description: 'Piedra del alma', complete: true},
            {description: 'Piedra del poder'},
            {description: 'Piedra del tiempo'},
            {description: 'Piedra del espacio'},
            {description: 'Piedra del realidad'}
        ]
    })

    return NextResponse.json({ message: 'Seed executed'})
}