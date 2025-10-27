import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/rendezvous
export async function GET() {
  try {
    const rdvs = await prisma.rendezvous.findMany({
      orderBy: { date: "desc" },
      include: { patient: true, docteur: true },
    });
    return NextResponse.json(rdvs);
  } catch (err: any) {
    console.error("GET /api/rendezvous error:", err);
    return NextResponse.json({ error: err.message || "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/rendezvous
export async function POST(request: Request) {
  try {
    const { patientId, docteurId, date } = await request.json();
    if (!patientId || !docteurId || !date) {
      return NextResponse.json({ error: "Patient, Docteur et Date requis" }, { status: 400 });
    }

    const rdv = await prisma.rendezvous.create({
      data: {
        patientId: Number(patientId),
        docteurId: Number(docteurId),
        date: new Date(date),
        
      },
      include: { patient: true, docteur: true },
    });

    return NextResponse.json(rdv, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/rendezvous error:", err);
    return NextResponse.json({ error: err.message || "Erreur création rendez-vous" }, { status: 500 });
  }
}

// PATCH /api/rendezvous
export async function PATCH(request: Request) {
  try {
    const { id, date, description } = await request.json();
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const updatedRdv = await prisma.rendezvous.update({
      where: { id: Number(id) },
      data: {
        date: date ? new Date(date) : undefined,
       
      },
      include: { patient: true, docteur: true },
    });

    return NextResponse.json(updatedRdv);
  } catch (err: any) {
    console.error("PATCH /api/rendezvous error:", err);
    return NextResponse.json({ error: err.message || "Erreur mise à jour rendez-vous" }, { status: 500 });
  }
}

// DELETE /api/rendezvous
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const deletedRdv = await prisma.rendezvous.delete({
      where: { id: Number(id) },
      include: { patient: true, docteur: true },
    });

    return NextResponse.json(deletedRdv);
  } catch (err: any) {
    console.error("DELETE /api/rendezvous error:", err);
    return NextResponse.json({ error: err.message || "Erreur suppression rendez-vous" }, { status: 500 });
  }
}
