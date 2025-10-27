import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/docteur
export async function GET() {
  try {
    const docteurs = await prisma.docteur.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(docteurs);
  } catch (err: any) {
    console.error("GET /api/docteur error:", err);
    return NextResponse.json({ error: err.message || "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/docteurs
export async function POST(request: Request) {
  try {
    const { nom, specialite, email, telephone } = await request.json();

    if (!nom || !specialite) {
      return NextResponse.json({ error: "Nom et spécialité requis" }, { status: 400 });
    }

    const docteur = await prisma.docteur.create({
      data: { nom, specialite, email, telephone },
    });

    return NextResponse.json(docteur, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/docteur error:", err);
    return NextResponse.json({ error: err.message || "Erreur création docteur" }, { status: 500 });
  }
}

// PATCH /api/docteur
export async function PATCH(request: Request) {
  try {
    const { id, ...data } = await request.json();
    const docteurId = Number(id);
    if (!docteurId) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const updatedDocteur = await prisma.docteur.update({
      where: { id: docteurId },
      data,
    });

    return NextResponse.json(updatedDocteur);
  } catch (err: any) {
    if (err.code === "P2025") return NextResponse.json({ error: "Docteur non trouvé" }, { status: 404 });
    console.error("PATCH /api/docteur error:", err);
    return NextResponse.json({ error: "Erreur mise à jour docteur" }, { status: 500 });
  }
}

// DELETE /api/docteur
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const docteurId = Number(id);
    if (!docteurId) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const deletedDocteur = await prisma.docteur.delete({
      where: { id: docteurId },
    });

    return NextResponse.json(deletedDocteur);
  } catch (err: any) {
    if (err.code === "P2025") return NextResponse.json({ error: "Docteur non trouvé" }, { status: 404 });
    console.error("DELETE /api/docteur error:", err);
    return NextResponse.json({ error: "Erreur suppression docteur" }, { status: 500 });
  }
}
