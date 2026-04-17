interface FilmCardProps {
    isim: string;
    tur: string;
    puan: number;
    onSil: () => void;
}

export default function FilmCard({ isim, tur, puan, onSil }: FilmCardProps) {
    const yildizlar = "*".repeat(puan);

    return (
        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-indigo-100/50 hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            {/* Üst kısımdaki dekoratif ince renk şeridi */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div>
                <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider rounded-full">
                        {tur}
                    </span>
                    <span className="text-2xl text-amber-400 font-black tracking-widest leading-none mt-1">
                        {yildizlar}
                    </span>
                </div>
                <h3 className="font-extrabold text-2xl text-slate-800 leading-tight mb-2">
                    {isim}
                </h3>
            </div>

            <button
                onClick={onSil}
                className="mt-6 w-full py-2.5 rounded-xl text-sm font-bold text-slate-500 bg-slate-50 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
            >
                Koleksiyondan Çıkar
            </button>
        </div>
    );
}
