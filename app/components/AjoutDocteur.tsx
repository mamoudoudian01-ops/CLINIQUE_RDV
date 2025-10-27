"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash, FileMinus } from "lucide-react";
import toast from "react-hot-toast";

type Docteur = {
  id: number;
  nom: string;
  specialite: string;
  email?: string;
  telephone?: string;
};

export default function DocteursPage() {
  const [docteurs, setDocteurs] = useState<Docteur[]>([]);
  const [nom, setNom] = useState("");
  const [specialite, setSpecialite] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchDocteurs = async () => {
    try {
      const res = await axios.get<Docteur[]>("/api/docteur");
      setDocteurs(res.data);
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur chargement docteurs");
    }
  };

  useEffect(() => {
    fetchDocteurs();
  }, []);

  const handleSubmit = async () => {
    if (!nom || !specialite) return toast.error("Nom et spécialité requis");

    try {
      if (editingId) {
        const res = await axios.patch("/api/docteur", { id: editingId, nom, specialite, email, telephone });
        setDocteurs((prev) => prev.map((d) => (d.id === editingId ? res.data : d)));
        toast.success("Docteur modifié");
        setEditingId(null);
      } else {
        const res = await axios.post("/api/docteur", { nom, specialite, email, telephone });
        setDocteurs((prev) => [res.data, ...prev]);
        toast.success("Docteur ajouté");
      }
      setNom(""); setSpecialite(""); setEmail(""); setTelephone("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur");
    }
  };

  const handleEdit = (d: Docteur) => {
    setEditingId(d.id);
    setNom(d.nom);
    setSpecialite(d.specialite);
    setEmail(d.email || "");
    setTelephone(d.telephone || "");
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete("/api/docteur", { data: { id } });
      setDocteurs((prev) => prev.filter((d) => d.id !== id));
      toast.success("Docteur supprimé");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || "Erreur suppression");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des Docteurs</h1>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input type="text" placeholder="Nom" className="input input-bordered" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input type="text" placeholder="Spécialité" className="input input-bordered" value={specialite} onChange={(e) => setSpecialite(e.target.value)} />
        <input type="email" placeholder="Email" className="input input-bordered" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="Téléphone" className="input input-bordered" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
        <button className="btn btn-primary" onClick={handleSubmit}>{editingId ? "Modifier" : "Ajouter"}</button>
      </div>

      {docteurs.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table w-full">
            <thead>
              <tr>
                <th>#</th><th>Nom</th><th>Spécialité</th><th>Email</th><th>Téléphone</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {docteurs.map((d, i) => (
                <tr key={d.id}>
                  <th>{i+1}</th><td>{d.nom}</td><td>{d.specialite}</td><td>{d.email}</td><td>{d.telephone}</td>
                  <td className="flex gap-2">
                    <button className="btn btn-sm btn-ghost" onClick={() => handleEdit(d)}><Pencil className="w-4 h-4" /></button>
                    <button className="btn btn-sm btn-ghost text-red-500" onClick={() => handleDelete(d.id)}><Trash className="w-4 h-4" /></button>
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
