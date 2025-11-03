import '../styles/CharacterInfo.css';

export const CharacterInfo = ({ character }) => {
    if (!character) return null;

    const {
        name,
        height,
        mass,
        hair_color,
        skin_color,
        eye_color,
        birth_year,
        gender,
    } = character;

    return (
        <div className="character-card">
            <div className="character-info">
                <h2>{name}</h2>
                <p><strong>Height:</strong> {height}</p>
                <p><strong>Mass:</strong> {mass}</p>
                <p><strong>Hair:</strong> {hair_color}</p>
                <p><strong>Skin:</strong> {skin_color}</p>
                <p><strong>Eyes:</strong> {eye_color}</p>
                <p><strong>Birth Year:</strong> {birth_year}</p>
                <p><strong>Gender:</strong> {gender}</p>
            </div>
        </div>
    );
}