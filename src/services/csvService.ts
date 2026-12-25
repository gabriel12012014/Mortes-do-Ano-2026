import Papa from 'papaparse';

export interface Person {
  id: string;
  name: string;
  age: string;
  area: string; // This will be mapped from 'filtro' (the broad category)
  role: string; // This will be mapped from 'area_atuacao' (specific role)
  month: string;
  description: string;
  image: string;
  credits: string;
  link: string;
  isFeatured: boolean;
}

export interface CsvRow {
  id: string;
  nome: string;
  idade: string;
  area_atuacao: string;
  filtro: string;
  descricao: string;
  foto: string;
  credito: string;
  mes: string;
  link: string;
  'destaques': string;
}

export const fetchPeopleFromCsv = async (csvUrl: string): Promise<Person[]> => {
  return new Promise((resolve, reject) => {
    const cacheBustedUrl = `${csvUrl}${csvUrl.includes('?') ? '&' : '?'}v=${Date.now()}`;
    Papa.parse<CsvRow>(cacheBustedUrl, {
      download: true,
      header: true,
      complete: (results) => {
        const data = results.data
          .filter((row) => row.nome && row.nome.trim() !== '') // Basic validation
          .map((row, index) => {
            // Resolve local images against the same base URL as the built assets.
            let imageSrc = row.foto;
            if (imageSrc && !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(imageSrc)) {
              const imagePath = imageSrc.startsWith('/')
                ? imageSrc.slice(1)
                : imageSrc.startsWith('images/') ? imageSrc : `images/${imageSrc}`;
              imageSrc = `${import.meta.env.BASE_URL}${imagePath}`;
            }

            return {
              id: `${row.id || 'person'}-${index}`,
              name: row.nome,
              age: row.idade,
              area: row.filtro ? row.filtro.trim() : '', // Using 'filtro' as the main grouping area
              role: row.area_atuacao,
              month: row.mes,
              description: row.descricao,
              image: imageSrc,
              credits: row.credito,
              link: row.link,
              isFeatured: row['destaques']?.toLowerCase().includes('destaque') || false
            };
          });
        resolve(data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};
