"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash, FileMinus } from "lucide-react";
import toast from "react-hot-toast";

type Patient = {
  id: number;
  nom: string;
  age: number;
  email?: string;
  telephone?: string;
};

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [nom, setNom] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Fetch patients
  const fetchPatients = async () => {
    try {
      const res = await axios.get<Patient[]>("/api/patients");
      setPatients(res.data);
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur chargement patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Ajouter ou modifier patient
  const handleSubmit = async () => {
    if (!nom || age === "" || isNaN(Number(age))) return toast.error("Nom et âge requis");

    try {
      if (editingId) {
        const res = await axios.patch("/api/patients", {
          id: editingId,
          nom,
          age,
          email,
          telephone,
        });
        setPatients((prev) => prev.map((p) => (p.id === editingId ? res.data : p)));
        toast.success("Patient modifié");
        setEditingId(null);
      } else {
        const res = await axios.post("/api/patients", { nom, age, email, telephone });
        setPatients((prev) => [res.data, ...prev]);
        toast.success("Patient ajouté");
      }

      setNom("");
      setAge("");
      setEmail("");
      setTelephone("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur");
    }
  };

  const handleEdit = (p: Patient) => {
    setEditingId(p.id);
    setNom(p.nom);
    setAge(p.age);
    setEmail(p.email || "");
    setTelephone(p.telephone || "");
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete("/api/patients", { data: { id } });
      setPatients((prev) => prev.filter((p) => p.id !== id));
      toast.success("Patient supprimé");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur suppression");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des Patients</h1>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Nom"
          className="input input-bordered"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <input
          type="number"
          placeholder="Âge"
          className="input input-bordered"
          value={age}
          onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))}
        />
        <input
          type="email"
          placeholder="Email"
          className="input input-bordered"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Téléphone"
          className="input input-bordered"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSubmit}>
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </div>

      {patients.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Nom</th>
                <th>Âge</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p, index) => (
                <tr key={p.id}>
                  <th>{index + 1}</th>
                  <td>{p.nom}</td>
                  <td>{p.age}</td>
                  <td>{p.email}</td>
                  <td>{p.telephone}</td>
                  <td className="flex gap-2">
                    <button className="btn btn-sm btn-ghost" onClick={() => handleEdit(p)}>
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="btn btn-sm btn-ghost text-red-500" onClick={() => handleDelete(p.id)}>
                      <Trash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-gray-400">
          <FileMinus className="w-20 h-20 animate-bounce" />
          <p className="text-xl font-semibold">La liste est vide 😢</p>
        </div>
      )}
    </div>
  );
}
