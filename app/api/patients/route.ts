import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/patients
export async function GET() {
  try {
    const patients = await prisma.patient.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(patients);
  } catch (err) {
    console.error("GET patients error:", err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST /api/patients
export async function POST(request: Request) {
  try {
    const { nom, age, email, telephone } = await request.json();

    const ageNumber = Number(age);
    if (!nom || isNaN(ageNumber)) {
      return NextResponse.json({ error: "Nom et âge requis" }, { status: 400 });
    }

    const patient = await prisma.patient.create({
      data: { nom, age: ageNumber, email, telephone },
    });

    return NextResponse.json(patient, { status: 201 });
  } catch (err) {
    console.error("POST patient error:", err);
    return NextResponse.json({ error: "Erreur création patient" }, { status: 500 });
  }
}

// PATCH /api/patients
export async function PATCH(request: Request) {
  try {
    const { id, ...data } = await request.json();
    const patientId = Number(id);
    if (!patientId) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const updatedPatient = await prisma.patient.update({
      where: { id: patientId },
      data,
    });

    return NextResponse.json(updatedPatient);
  } catch (err: any) {
    if (err.code === "P2025") return NextResponse.json({ error: "Patient non trouvé" }, { status: 404 });
    console.error("PATCH patient error:", err);
    return NextResponse.json({ error: "Erreur mise à jour patient" }, { status: 500 });
  }
}

// DELETE /api/patients
export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const patientId = Number(id);
    if (!patientId) return NextResponse.json({ error: "ID requis" }, { status: 400 });

    const deletedPatient = await prisma.patient.delete({
      where: { id: patientId },
    });

    return NextResponse.json(deletedPatient);
  } catch (err: any) {
    if (err.code === "P2025") return NextResponse.json({ error: "Patient non trouvé" }, { status: 404 });
    console.error("DELETE patient error:", err);
    return NextResponse.json({ error: "Erreur suppression patient" }, { status: 500 });
  }
}