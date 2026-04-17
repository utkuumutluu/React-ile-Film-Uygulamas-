import FilmCard from "./FilmCard";

interface Film {
    isim: string;
    tur: string;
    puan: number;
}

interface FilmListProps {
    filmler: Film[];
    onSil: (index: number) => void;
}

export default function FilmList({ filmler, onSil }: FilmListProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filmler.map((film, index) => (
                <FilmCard
                    key={index}
                    isim={film.isim}
                    tur={film.tur}
                    puan={film.puan}
                    onSil={() => onSil(index)}
                />
            ))}
        </div>
    );
}
