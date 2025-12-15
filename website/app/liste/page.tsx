import { getPotions } from "../Modifications/action";
import PotionsEntry from "../components/PotionsEntry";

export default async function ListePage() {
  // 1. On récupère les données
  const potions = await getPotions();

  return (
    <div className="container mx-auto max-w-2xl">
      <h1 className="text-center text-3xl my-8 text-sky-900 font-bold">
        Grimoire de Potions
      </h1>

      <div className="space-y-4">
        {potions.map((potion) => (
          <div key={potion.id} className="relative group">
            <PotionsEntry 
                title={potion.title} 
                category={potion.category}
            >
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
            </PotionsEntry>
          </div>
        ))}

        {potions.length === 0 && (
            <p className="text-center text-slate-500 italic">Aucune potion dans le grimoire...</p>
        )}
      </div>
    </div>
  );
}