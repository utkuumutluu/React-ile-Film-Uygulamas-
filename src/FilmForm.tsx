interface FilmFormProps {
    isim: string;
    tur: string;
    puan: number;
    onIsimChange: (val: string) => void;
    onTurChange: (val: string) => void;
    onPuanChange: (val: number) => void;
    onEkle: (e: React.FormEvent) => void;
}

export default function FilmForm({
    isim,
    tur,
    puan,
    onIsimChange,
    onTurChange,
    onPuanChange,
    onEkle,
}: FilmFormProps) {
    return (
        <form
            onSubmit={onEkle}
            className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 mb-8"
        >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end">
                <div className="md:col-span-2 flex flex-col">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                        Film Adı
                    </label>
                    <input
                        type="text"
                        value={isim}
                        onChange={(e) => onIsimChange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                        placeholder="Örn: Inception"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                        Tür
                    </label>
                    <select
                        value={tur}
                        onChange={(e) => onTurChange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
                    >
                        <option value="">Seçiniz</option>
                        <option value="Aksiyon">Aksiyon</option>
                        <option value="Komedi">Komedi</option>
                        <option value="Dram">Dram</option>
                        <option value="Bilim Kurgu">Bilim Kurgu</option>
                        <option value="Fantastik">Fantastik</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                        Puan (1-5)
                    </label>
                    <input
                        type="number"
                        min="1"
                        max="5"
                        value={puan}
                        onChange={(e) => onPuanChange(Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
                    />
                </div>
            </div>
            <button
                type="submit"
                className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
                Koleksiyona Ekle
            </button>
        </form>
    );
}
