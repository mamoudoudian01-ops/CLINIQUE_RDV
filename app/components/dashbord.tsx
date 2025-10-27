"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Users, UserCheck, Calendar, Clock, Filter } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import toast from "react-hot-toast";

type Patient = { id: number; nom: string };
type Docteur = { id: number; nom: string };
type Rendezvous = { id: number; date: string; patient: Patient; docteur: Docteur };

export default function DashboardWithFilters() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [docteurs, setDocteurs] = useState<Docteur[]>([]);
  const [rdvs, setRdvs] = useState<Rendezvous[]>([]);
  const [filteredRdvs, setFilteredRdvs] = useState<Rendezvous[]>([]);

  const [filterPatientId, setFilterPatientId] = useState<number | "">("");
  const [filterDocteurId, setFilterDocteurId] = useState<number | "">("");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filterPatientId, filterDocteurId, filterDate, rdvs]);

  const fetchData = async () => {
    try {
      const [pRes, dRes, rRes] = await Promise.all([
        axios.get<Patient[]>("/api/patients"),
        axios.get<Docteur[]>("/api/docteur"),
        axios.get<Rendezvous[]>("/api/rendezvous"),
      ]);
      setPatients(pRes.data);
      setDocteurs(dRes.data);
      setRdvs(rRes.data);
      setFilteredRdvs(rRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Erreur chargement données");
    }
  };

  const applyFilters = () => {
    let data = [...rdvs];
    if (filterPatientId) data = data.filter(r => r.patient.id === filterPatientId);
    if (filterDocteurId) data = data.filter(r => r.docteur.id === filterDocteurId);
    if (filterDate) data = data.filter(r => r.date.slice(0, 10) === filterDate);
    setFilteredRdvs(data);
  };

  // Stats
  const totalPatients = patients.length;
  const totalDocteurs = docteurs.length;
  const totalRdvs = rdvs.length;
  const upcomingRdvs = rdvs.filter(r => new Date(r.date) >= new Date()).length;
  const pastRdvs = totalRdvs - upcomingRdvs;

  // Graphiques
  const rdvsByDate: { date: string; count: number }[] = [];
  const mapDateCount: Record<string, number> = {};
  filteredRdvs.forEach(r => {
    const day = new Date(r.date).toLocaleDateString();
    mapDateCount[day] = (mapDateCount[day] || 0) + 1;
  });
  for (const [date, count] of Object.entries(mapDateCount)) rdvsByDate.push({ date, count });

  const rdvsByDocteur: { docteur: string; count: number }[] = [];
  const mapDocCount: Record<string, number> = {};
  filteredRdvs.forEach(r => {
    const doc = r.docteur.nom;
    mapDocCount[doc] = (mapDocCount[doc] || 0) + 1;
  });
  for (const [doc, count] of Object.entries(mapDocCount)) rdvsByDocteur.push({ docteur: doc, count });

  return (
    <div className="p-6 space-y-8">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="card bg-blue-500 text-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:scale-105 transform transition">
          <Users className="w-12 h-12" />
          <div>
            <h2 className="text-3xl font-bold">{totalPatients}</h2>
            <p>Patients</p>
          </div>
        </div>
        <div className="card bg-green-500 text-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:scale-105 transform transition">
          <UserCheck className="w-12 h-12" />
          <div>
            <h2 className="text-3xl font-bold">{totalDocteurs}</h2>
            <p>Docteurs</p>
          </div>
        </div>
        <div className="card bg-yellow-500 text-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:scale-105 transform transition">
          <Calendar className="w-12 h-12" />
          <div>
            <h2 className="text-3xl font-bold">{totalRdvs}</h2>
            <p>Rendez-vous</p>
          </div>
        </div>
        <div className="card bg-purple-500 text-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:scale-105 transform transition">
          <Clock className="w-12 h-12" />
          <div>
            <h2 className="text-3xl font-bold">{upcomingRdvs}</h2>
            <p>À venir</p>
          </div>
        </div>
        <div className="card bg-red-500 text-white p-6 rounded-xl shadow-lg flex items-center gap-4 hover:scale-105 transform transition">
          <Clock className="w-12 h-12" />
          <div>
            <h2 className="text-3xl font-bold">{pastRdvs}</h2>
            <p>Passés</p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 items-center">
        <Filter className="w-6 h-6 text-gray-500" />
        <select
          className="input input-bordered w-full md:w-1/4"
          value={filterPatientId}
          onChange={e => setFilterPatientId(Number(e.target.value))}
        >
          <option value="">Filtrer par patient</option>
          {patients.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
        </select>
        <select
          className="input input-bordered w-full md:w-1/4"
          value={filterDocteurId}
          onChange={e => setFilterDocteurId(Number(e.target.value))}
        >
          <option value="">Filtrer par docteur</option>
          {docteurs.map(d => <option key={d.id} value={d.id}>{d.nom}</option>)}
        </select>
        <input
          type="date"
          className="input input-bordered w-full md:w-1/4"
          value={filterDate}
          onChange={e => setFilterDate(e.target.value)}
        />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Rendez-vous par jour</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rdvsByDate}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Rendez-vous par docteur</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rdvsByDocteur}>
              <XAxis dataKey="docteur" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#facc15" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Liste filtrée des rendez-vous */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Rendez-vous</h2>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Docteur</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredRdvs.map((r, idx) => (
                <tr key={r.id}>
                  <th>{idx + 1}</th>
                  <td>{r.patient.nom}</td>
                  <td>{r.docteur.nom}</td>
                  <td>{new Date(r.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
