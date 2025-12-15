
"use client"; // Indispensable pour utiliser useState

import { useState } from "react";
import { editPotion, deletePotion } from "@/app/Modifications/action"; // Vérifiez le chemin vers votre action.ts
import PotionsEntry from "./PotionsEntry";

type PotionRowProps = {
  potion: {
    id: string;
    title: string;
    employer: string;
    description: string;
    category: string;
  };
};

export default function Potionmodif({ potion }: PotionRowProps) {
  const [isEditing, setIsEditing] = useState(false);


  if (isEditing) {
    return (
      <div className="bg-slate-50 p-4 border-2 border-sky-200 rounded-xl mx-4 my-8">
        <form
          action={async (formData) => {
            await editPotion(formData);
            setIsEditing(false); // On ferme le mode édition après la sauvegarde
          }}
          className="flex flex-col gap-3"
        >
          {/* Champ caché pour l'ID */}
          <input type="hidden" name="id" value={potion.id} />

          <div className="flex gap-2">
            <input
              name="title"
              defaultValue={potion.title}
              className="flex-1 p-2 rounded border border-slate-300"
              placeholder="Nom"
              required
            />
            <select
              name="category"
              defaultValue={potion.category}
              className="p-2 rounded border border-slate-300"
            >
              <option value="Curative">Curative</option>
              <option value="Offensive">Offensive</option>
              <option value="Protectrice">Protectrice</option>
            </select>
          </div>

          <input
            name="employer"
            defaultValue={potion.employer}
            className="p-2 rounded border border-slate-300"
            placeholder="Ingrédient"
            required
          />
          <input
            name="description"
            type="number"
            min="1"
            max="100"
            defaultValue={potion.description}
            className="p-2 rounded border border-slate-300"
            placeholder="Puissance"
            required
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-slate-500 hover:text-slate-700 px-3 py-1"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              Sauvegarder ✅
            </button>
          </div>
        </form>
      </div>
    );
  }

  // SI ON EST EN MODE AFFICHAGE : On affiche la carte normale
  return (
    <div className="relative group">
      <PotionsEntry
        title={potion.title}
        category={potion.category}
      >
        <div className="flex justify-between items-start">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <span className="font-semibold text-slate-700">Ingrédient : </span>
              {potion.employer}
            </li>
            <li>
              <span className="font-semibold text-slate-700">Puissance : </span>
              {potion.description}
            </li>
          </ul>

          <div className="flex flex-col gap-2 ml-4">
            {/* BOUTON MODIFIER */}
            <button
              onClick={() => setIsEditing(true)}
              className="text-sky-600 hover:text-sky-800 text-sm font-bold border border-sky-200 hover:bg-sky-50 rounded px-2 py-1 transition"
            >
              Modifier ✏️
            </button>

            {/* BOUTON SUPPRIMER */}
            <form action={deletePotion.bind(null, potion.id)}>
              <button
                type="submit"
                className="text-red-400 hover:text-red-700 text-sm font-bold border border-red-200 hover:bg-red-50 rounded px-2 py-1 transition w-full"
              >
                Supprimer 🗑️
              </button>
            </form>
          </div>
        </div>
      </PotionsEntry>
    </div>
  );
}