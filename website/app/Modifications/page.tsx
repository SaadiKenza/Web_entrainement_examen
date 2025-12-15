import PotionsEntry from "../components/PotionsEntry";
import { getPotions, createPotion, deletePotion } from "./action";
import Potionmodif from "../components/Potionsmodif";

export default async function Potions() {
    const potions = await getPotions();

    return(
        <>
            <h1 className="text-center text-3xl my-8">Potions</h1> 

            {/* --- FORMULAIRE D'AJOUT (Inchangé) --- */}
            <div className="bg-slate-100 p-6 border-2 border-dashed border-slate-300 rounded-xl mx-4 mb-8">
                <h2 className="text-xl font-bold text-slate-700 mb-4">Ajouter une nouvelle potion</h2>
                <form action={createPotion} className="flex flex-col gap-3">
                    <input name="title" type="text" placeholder="Nom de la potion" className="p-2 rounded border border-slate-300" required />
                    <input name="employer" type="text" placeholder="Ingrédient principal" className="p-2 rounded border border-slate-300" required />
                    <input name="description" type="number" min="1" max="100" placeholder="Puissance magique" className="p-2 rounded border border-slate-300" required />
                    <select name='category' className="p-2 rounded border border-slate-300" required defaultValue="">
                        <option value="" disabled>Choisir le type de potion</option>
                        <option value="Curative">Curative</option>
                        <option value="Curative">Offensive</option>
                        <option value="Curative">Protectrice</option>
                    </select>
                    <button type="submit" className="bg-sky-800 text-white font-bold py-2 px-4 rounded hover:bg-sky-700 transition mt-2 cursor-pointer">
                        Ajouter la nouvelle potion
                    </button>
                </form>
            </div>

            {/* --- LISTE DES Potions --- */}
            <div className="space-y-4">
                {potions.map((potion) => (
                    <Potionmodif key={potion.id} potion={potion} />
                ))}
            </div>
        </>
    )
}