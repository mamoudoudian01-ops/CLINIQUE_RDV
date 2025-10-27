"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash, FileMinus } from "lucide-react";
import toast from "react-hot-toast";

type Patient = { id: number; nom: string };
type Docteur = { id: number; nom: string };
type Rendezvous = {
  id: number;
  date: string;
  patient: Patient;
  docteur: Docteur;
};

export default function RendezvousPage() {
  const [rdvs, setRdvs] = useState<Rendezvous[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [docteurs, setDocteurs] = useState<Docteur[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<number | "">("");
  const [selectedDocteur, setSelectedDocteur] = useState<number | "">("");
  const [date, setDate] = useState("");
  
  const [editingId, setEditingId] = useState<number | null>(null);

  // Fetch patients, docteurs et rdvs
  const fetchData = async () => {
    try {
      const [pRes, dRes, rRes] = await Promise.all([
        axios.get("/api/patients"),
        axios.get("/api/docteur"),
        axios.get("/api/rendezvous"),
      ]);
      setPatients(pRes.data);
      setDocteurs(dRes.data);
      setRdvs(rRes.data);
    } catch (err: any) {
      console.error(err);
      toast.error("Erreur chargement données");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    if (!selectedPatient || !selectedDocteur || !date)
       return toast.error("Tous les champs requis");
    try {
      if (editingId) {
        const res = await axios.patch("/api/rendezvous", { id: editingId, date});
        setRdvs((prev) => prev.map((r) => (r.id === editingId ? res.data : r)));
        toast.success("Rendez-vous modifié");
        setEditingId(null);
      } else {
        const res = await axios.post("/api/rendezvous", { patientId: selectedPatient, docteurId: selectedDocteur, date });
        setRdvs((prev) => [res.data, ...prev]);
        toast.success("Rendez-vous ajouté");
      }
      setSelectedPatient(""); 
      setSelectedDocteur("");
      setDate(""); 
    } catch (err: any) {
      console.error(err);
      toast.error("Erreur sauvegarde");
    }
  };

  const handleEdit = (r: Rendezvous) => {
    setEditingId(r.id);
    setSelectedPatient(r.patient.id);
    setSelectedDocteur(r.docteur.id);
    setDate(r.date.slice(0,16)); // datetime-local format
   
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete("/api/rendezvous", { data: { id } });
      setRdvs((prev) => prev.filter((r) => r.id !== id));
      toast.success("Rendez-vous supprimé");
    } catch (err) {
      console.error(err);
      toast.error("Erreur suppression");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestion des Rendez-vous</h1>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <select className="input input-bordered" 
        value={selectedPatient}
         onChange={(e) => setSelectedPatient(Number(e.target.value))}>
          <option value="">Sélectionnez Patient</option>
          {patients.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
        </select>
        <select className="input input-bordered"
         value={selectedDocteur} 
         onChange={(e) => setSelectedDocteur(Number(e.target.value))}>
          <option value="">Sélectionnez Docteur</option>
          {docteurs.map(d => <option key={d.id} value={d.id}>{d.nom}</option>)}
        </select>
        <input type="datetime-local" 
        className="input input-bordered" 
        value={date} onChange={(e) => setDate(e.target.value)} />
       
        <button className="btn btn-primary" onClick={handleSubmit}>{editingId ? "Modifier" : "Ajouter"}</button>
      </div>

      {rdvs.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Docteur</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rdvs.map((r,i) => (
                <tr key={r.id}>
                  <th>{i+1}</th>
                  <td>{r.patient.nom}</td>
                  <td>{r.docteur.nom}</td>
                  <td>{new Date(r.date).toLocaleString()}</td>
                  <td className="flex gap-2">
                    <button className="btn btn-sm btn-ghost" 
                    onClick={() => handleEdit(r)}>
                      <Pencil className="w-4 h-4"/>
                      </button>
                    <button className="btn btn-sm btn-ghost text-red-500"
                     onClick={() => handleDelete(r.id)}>
                      <Trash className="w-4 h-4"/>
                      </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-gray-400">
          <FileMinus className="w-20 h-20 animate-bounce"/>
          <p className="text-xl font-semibold">La liste est vide 😢</p>
        </div>
      )}
    </div>
  );
}
