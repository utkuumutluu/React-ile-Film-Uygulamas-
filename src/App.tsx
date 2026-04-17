import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FilmForm from "./FilmForm";
import FilmList from "./FilmList";

interface Film {
    isim: string;
    tur: string;
    puan: number;
}

export default function App() {
    const [filmler, setFilmler] = useState<Film[]>([]);
    const [isim, setIsim] = useState("");
    const [tur, setTur] = useState("");
    const [puan, setPuan] = useState(1);
    const [filtre, setFiltre] = useState("");

    const filmEkle = (e: React.FormEvent) => {
        e.preventDefault();

        if (!isim.trim() || !tur) {
            alert("Lütfen film adı ve türü alanlarını eksiksiz doldurun.");
            return;
        }

        const yeniFilm: Film = { isim, tur, puan };
        setFilmler([...filmler, yeniFilm]);

        setIsim("");
        setTur("");
        setPuan(1);
    };

    const sil = (index: number) => {
        setFilmler(filmler.filter((_, i) => i !== index));
    };

    const filtrelenmisFilmler = filtre
        ? filmler.filter((f) => f.tur === filtre)
        : filmler;

    const toplamFilm = filmler.length;
    const ortalamaPuan =
        toplamFilm > 0
            ? (
                  filmler.reduce((acc, film) => acc + film.puan, 0) / toplamFilm
              ).toFixed(1)
            : 0;

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-4 max-w-5xl">
                <FilmForm
                    isim={isim}
                    tur={tur}
                    puan={puan}
                    onIsimChange={setIsim}
                    onTurChange={setTur}
                    onPuanChange={setPuan}
                    onEkle={filmEkle}
                />

                {/* İstatistik ve Filtreleme */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-5 rounded-2xl border border-slate-100 mb-8 gap-4 shadow-sm">
                    <div className="flex gap-8">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Toplam Film
                            </span>
                            <span className="text-2xl font-black text-slate-800">
                                {toplamFilm}
                            </span>
                        </div>
                        <div className="w-px bg-slate-100"></div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Ortalama Puan
                            </span>
                            <span className="text-2xl font-black text-indigo-600">
                                {ortalamaPuan}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center w-full sm:w-auto">
                        <select
                            value={filtre}
                            onChange={(e) => setFiltre(e.target.value)}
                            className="w-full sm:w-48 bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all cursor-pointer"
                        >
                            <option value="">Tüm Türleri Göster</option>
                            <option value="Aksiyon">Aksiyon</option>
                            <option value="Komedi">Komedi</option>
                            <option value="Dram">Dram</option>
                            <option value="Bilim Kurgu">Bilim Kurgu</option>
                            <option value="Fantastik">Fantastik</option>
                        </select>
                    </div>
                </div>

                {/* Boş Liste Ekranı / Film Listesi */}
                {filtrelenmisFilmler.length === 0 ? (
                    <div className="flex flex-col items-center justify-center bg-white py-16 px-4 rounded-3xl border-2 border-dashed border-slate-200 text-center">
                        <div className="text-4xl mb-4 opacity-50">🎬</div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2">
                            Gösterilecek Film Yok
                        </h3>
                        <p className="text-slate-500 max-w-sm">
                            {filmler.length === 0
                                ? "Koleksiyonun şu an boş. Yukarıdaki formu kullanarak ilk filmini ekleyebilirsin."
                                : "Seçtiğin türe ait bir film koleksiyonunda bulunmuyor."}
                        </p>
                    </div>
                ) : (
                    <FilmList filmler={filtrelenmisFilmler} onSil={sil} />
                )}
            </main>

            <Footer />
        </div>
    );
}
