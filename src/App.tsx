import { useEffect, useState, useMemo, useRef } from 'react';
import { fetchPeopleFromCsv, Person } from './services/csvService';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MasonryGrid from './components/MasonryGrid';
import Credits from './components/Credits';
import Timeline from './components/Timeline';
import './App.css';

// Vite copies public/ to the build output, so this path works in dev and in dist.
const CSV_URL = `${import.meta.env.BASE_URL}data/mortes-2026.csv`;

const MONTH_ORDER = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

function App() {
    const [people, setPeople] = useState<Person[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filter State
    const [filterType, setFilterType] = useState<'all' | 'area' | 'month'>('all');
    const [filterValue, setFilterValue] = useState<string>('');

    // Timeline State
    const [activeMonth, setActiveMonth] = useState<string | null>(null);
    const monthRefs = useRef<{ [key: string]: HTMLElement | null }>({});
    const contentRef = useRef<HTMLDivElement>(null);
    const [isFilterVisible, setIsFilterVisible] = useState(true); // Default true for desktop
    const creditsRef = useRef<HTMLDivElement>(null);

    // Dark Mode State (Test) - Defaulting to false (Light Mode) as per request, button hidden
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchPeopleFromCsv(CSV_URL);
                setPeople(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Erro ao carregar o arquivo CSV. Verifique se ele está disponível no caminho configurado.');
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Helper to normalize month names
    const normalizeMonth = (month: string) => {
        if (!month) return '';
        const lower = month.trim().toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    };

    // Extract unique values for filters
    const areas = useMemo(() => Array.from(new Set(people.map(p => p.area))).sort(), [people]);
    const months = useMemo(() => {
        const availableMonths = Array.from(new Set(people.map(p => normalizeMonth(p.month))));
        return MONTH_ORDER.filter(m => availableMonths.includes(m));
    }, [people]);

    // Filter logic
    const filteredPeople = useMemo(() => {
        if (filterType === 'all') {
            return people;
        }
        if (!filterValue) {
            return people;
        }

        const result = people.filter(p => {
            if (filterType === 'area') {
                return p.area.trim() === filterValue.trim();
            }
            if (filterType === 'month') return normalizeMonth(p.month) === filterValue.trim();
            return true;
        });

        return result;
    }, [people, filterType, filterValue]);

    const handleFilterChange = (type: 'all' | 'area' | 'month', value?: string) => {
        setFilterType(type);
        setFilterValue(value || '');

        // Scroll to content top
        if (contentRef.current) {
            const headerOffset = 100; // Adjust based on sticky header/filter height
            const elementPosition = contentRef.current.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    // Group by month for timeline view
    const peopleByMonth = useMemo(() => {
        const grouped: { [key: string]: Person[] } = {};

        // Initialize with available months to ensure order
        months.forEach(m => grouped[m] = []);

        filteredPeople.forEach(person => {
            const month = normalizeMonth(person.month);
            if (grouped[month]) {
                grouped[month].push(person);
            } else {
                // Handle cases where month might not be in the initial list (e.g. typos)
                if (!grouped[month]) grouped[month] = [];
                grouped[month].push(person);
            }
        });

        return grouped;
    }, [filteredPeople, months]);

    const handleMonthClick = (month: string) => {
        const element = monthRefs.current[month];
        if (element) {
            const headerOffset = 100; // Adjust based on header height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setActiveMonth(month);
        }
    };


    // Scroll spy to update active month and filter visibility
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 200; // Offset

            // Update active month
            for (const month of months) {
                const element = monthRefs.current[month];
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveMonth(month);
                        break;
                    }
                }
            }

            // Update filter visibility
            if (contentRef.current) {
                const contentTop = contentRef.current.offsetTop;
                // Show only when content is near the top of the viewport (header mostly scrolled away)
                let shouldShow = window.scrollY > (contentTop - 200);

                // Hide if Credits are visible
                if (creditsRef.current) {
                    const creditsRect = creditsRef.current.getBoundingClientRect();
                    // If the top of the credits section is visible in the viewport
                    if (creditsRect.top < window.innerHeight) {
                        shouldShow = false;
                    }
                }

                setIsFilterVisible(shouldShow);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [months]);

    // Apply dark mode to body
    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [isDarkMode]);

    // Calculate enabled months based on current filter
    const enabledMonths = useMemo(() => {
        return Array.from(new Set(filteredPeople.map(p => normalizeMonth(p.month))));
    }, [filteredPeople]);

    return (
        <div className="app-container">
            <Header people={people} />

            <main>
                <div className="intro-section">
                    <p>Ao longo de 2026, o Brasil e o mundo se despediram de nomes que fizeram parte da vida de várias gerações. Houve perdas na televisão, no cinema e na música, mas também no esporte, no jornalismo, na política e na ciência. Entre os que morreram estão pessoas com décadas de carreira e outras que ficaram conhecidas há pouco tempo, muitas vezes pelas redes sociais. Veja a seguir a lista de quem morreu neste ano e clique para relembrar momentos marcantes da trajetória de cada um.</p>
                </div>

                <div className="app-body" ref={contentRef}>
                    <div className="left-column">
                        <FilterBar
                            areas={areas}
                            activeFilter={filterType}
                            filterValue={filterValue}
                            onFilterChange={handleFilterChange}
                            isVisible={isFilterVisible}
                        />
                        <Timeline
                            months={MONTH_ORDER}
                            activeMonth={activeMonth}
                            onMonthClick={handleMonthClick}
                            enabledMonths={enabledMonths}
                        />
                    </div>
                    <div className="right-column">

                        {loading ? (
                            <div className="loading">Carregando...</div>
                        ) : error ? (
                            <div className="error">{error}</div>
                        ) : (
                            <div className="months-container">
                                {months.map(month => {
                                    const monthPeople = peopleByMonth[month];
                                    if (!monthPeople || monthPeople.length === 0) return null;

                                    return (
                                        <section
                                            key={month}
                                            id={`month-${month}`}
                                            ref={el => monthRefs.current[month] = el}
                                            className="month-section"
                                        >
                                            <h2 className="month-title">{month}</h2>
                                            <MasonryGrid people={monthPeople} />
                                        </section>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <div ref={creditsRef}>
                <Credits />
            </div>

            {/* Test floating button for Dark Mode */}
            <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    left: '20px',
                    zIndex: 9999,
                    padding: '10px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: 'var(--color-text)',
                    color: 'var(--color-bg)',
                    cursor: 'pointer',
                    boxShadow: '0 2px 10px var(--color-shadow)',
                    width: '50px',
                    height: '50px',
                    fontSize: '20px',
                    display: 'none' // Hidden as per request
                }}
                title="Alternar Tema (Teste)"
            >
                {isDarkMode ? '☀' : '☾'}
            </button>
        </div>
    );
}

export default App;
