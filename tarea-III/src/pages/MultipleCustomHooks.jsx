import { useState } from 'react';
import { Loading } from '../components/Loading';
import { CharacterInfo } from '../components/CharacterInfo';
import { useFetch } from '../hooks/useFetch';
import '../styles/MultipleCustomHooks.css';

export const MultipleCustomHooks = () => {
    const [pageUrl, setPageUrl] = useState('https://swapi.dev/api/people/');
    const [selectedIndex, setSelectedIndex] = useState(0);

    const { data: pageData, isLoading, hasError } = useFetch(pageUrl);

    const people = pageData?.results || [];

    const goPrevPage = () => {
        if (pageData?.previous) {
            setPageUrl(pageData.previous);
            setSelectedIndex(0);
        }
    };

    const goNextPage = () => {
        if (pageData?.next) {
            setPageUrl(pageData.next);
            setSelectedIndex(0);
        }
    };

    const prevPerson = () => {
        if (people.length === 0) return;
        setSelectedIndex(i => (i - 1 + people.length) % people.length);
    };

    const nextPerson = () => {
        if (people.length === 0) return;
        setSelectedIndex(i => (i + 1) % people.length);
    };

    const selectedPerson = people[selectedIndex] || null;

    let pageNumber = 1;
    try {
        const u = new URL(pageUrl);
        const p = u.searchParams.get('page');
        pageNumber = p ? parseInt(p) : 1;
    } catch (e) {
        pageNumber = 1;
    }

    return (
        <div className="multiple-hooks-container">
            <h1>Star Wars Characters (SWAPI)</h1>

            <div className="page-controls">
                <button onClick={goPrevPage} disabled={!pageData || !pageData.previous}>Previous Page</button>
                <span className="page-info">Page: {pageData ? pageNumber : '—'}</span>
                <button onClick={goNextPage} disabled={!pageData || !pageData.next}>Next Page</button>
            </div>

            <div className="person-controls">
                <button onClick={prevPerson} disabled={people.length === 0}>Previous Person</button>
                <span className="current-person">{selectedPerson?.name || '—'}</span>
                <button onClick={nextPerson} disabled={people.length === 0}>Next Person</button>
            </div>

            {isLoading && <Loading />}

            {hasError && <div className="error">Error loading data</div>}

            {!isLoading && !hasError && (
                <div className="people-list">
                    <ul>
                        {people.map((p, idx) => (
                            <li key={p.url} className={idx === selectedIndex ? 'selected' : ''} onClick={() => setSelectedIndex(idx)}>
                                {p.name}
                            </li>
                        ))}
                    </ul>

                    <CharacterInfo character={selectedPerson} />
                </div>
            )}
        </div>
    );
};
