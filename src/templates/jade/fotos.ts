// Fotografias do estilo "jade": stand-ins licenciados do Wikimedia Commons (photos.mjs search e
// fetch da skill design-taste-frontend), em public/assets/img/. Nenhuma é da clínica: cada uma
// deve ser trocada por uma foto própria (a lista está no relatório da conversão). Autor, licença
// e página de origem alimentam a página de créditos.
export interface Foto {
  id: string; src: string; srcset: string; w: number; h: number; alt: string; pos: string;
  autor: string; licenca: string; licencaUrl: string; origem: string;
}

const dir = '/assets/img/';
export const FOTOS = {
  hero: { id: 'f79966238', src: `${dir}photo-f79966238-1280.jpg`, srcset: `${dir}photo-f79966238-500.jpg 500w, ${dir}photo-f79966238-960.jpg 960w, ${dir}photo-f79966238-1280.jpg 1280w`, w: 1280, h: 757, alt: "Aferição da pressão arterial no exame clínico, com estetoscópio e prancheta sobre a mesa", pos: '50% 50%',
    autor: "rawpixel.com", licenca: 'CC0', licencaUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en', origem: "https://commons.wikimedia.org/wiki/File:Blood_pressure_monitoring.jpg" },
  aso: { id: 'f4540951', src: `${dir}photo-f4540951.jpg`, srcset: `${dir}photo-f4540951-500.jpg 500w, ${dir}photo-f4540951-960.jpg 960w, ${dir}photo-f4540951.jpg 1280w`, w: 1280, h: 883, alt: "Estetoscópio em uso durante o exame clínico", pos: '60% 50%',
    autor: "Stethoscopes", licenca: 'CC BY-SA 3.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0', origem: "https://commons.wikimedia.org/wiki/File:Stethoscope_in_use.jpg" },
  audiometria: { id: 'f141196956', src: `${dir}photo-f141196956-960.jpg`, srcset: `${dir}photo-f141196956-500.jpg 500w, ${dir}photo-f141196956-960.jpg 960w`, w: 960, h: 1280, alt: "Cabine acústica com o audiômetro ao lado", pos: '50% 78%',
    autor: "Onwuka Glory", licenca: 'CC0', licencaUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en', origem: "https://commons.wikimedia.org/wiki/File:A_hearing_test_machine.jpg" },
  laboratorio: { id: 'f113879137', src: `${dir}photo-f113879137.jpg`, srcset: `${dir}photo-f113879137-500.jpg 500w, ${dir}photo-f113879137-960.jpg 960w, ${dir}photo-f113879137.jpg 1280w`, w: 1280, h: 962, alt: "Tubo de coleta com amostra de sangue segurado por uma mão de luva", pos: '40% 55%',
    autor: "Ajay Kumar Chaurasiya", licenca: 'CC BY-SA 4.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/4.0', origem: "https://commons.wikimedia.org/wiki/File:EDTA_Tube_for_CBC.jpg" },
  ecg: { id: 'f131419788', src: `${dir}photo-f131419788-960.jpg`, srcset: `${dir}photo-f131419788-500.jpg 500w, ${dir}photo-f131419788-960.jpg 960w`, w: 960, h: 632, alt: "Traçado de eletrocardiograma de 12 derivações", pos: '50% 75%',
    autor: "Peterhcharlton", licenca: 'CC BY 4.0', licencaUrl: 'https://creativecommons.org/licenses/by/4.0', origem: "https://commons.wikimedia.org/wiki/File:12_lead_ECG.jpg" },
  acuidade: { id: 'f21557442', src: `${dir}photo-f21557442.jpg`, srcset: `${dir}photo-f21557442-500.jpg 500w, ${dir}photo-f21557442-960.jpg 960w, ${dir}photo-f21557442.jpg 1280w`, w: 1280, h: 1580, alt: "Tabela de letras para o teste de acuidade visual", pos: '50% 40%',
    autor: "LEMEN", licenca: 'CC BY-SA 3.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0', origem: "https://commons.wikimedia.org/wiki/File:%C3%89chelle_Monoyer.jpg" },
  obra: { id: 'f142088948', src: `${dir}photo-f142088948-960.jpg`, srcset: `${dir}photo-f142088948-500.jpg 500w, ${dir}photo-f142088948-960.jpg 960w`, w: 960, h: 640, alt: "Dois trabalhadores de capacete e colete refletivo em um canteiro de obras", pos: '70% 60%',
    autor: "Boudoirphotographyguide", licenca: 'CC BY 4.0', licencaUrl: 'https://creativecommons.org/licenses/by/4.0', origem: "https://commons.wikimedia.org/wiki/File:Construction_Photography_of_Workers_on_Site_by_Construction_Photographer_Daniel_Mekis.jpg" },
  industria: { id: 'f42194740', src: `${dir}photo-f42194740-960.jpg`, srcset: `${dir}photo-f42194740-500.jpg 500w, ${dir}photo-f42194740-960.jpg 960w`, w: 960, h: 686, alt: "Trabalhador de macacão e cinto de segurança em uma planta industrial", pos: '30% 55%',
    autor: "CEphoto, Uwe Aranas", licenca: 'CC BY-SA 3.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0', origem: "https://commons.wikimedia.org/wiki/File:Cologne_Germany_Industrial-work-with-Personal-Protective-Equipment-01.jpg" },
  treino: { id: 'f39732179', src: `${dir}photo-f39732179.jpg`, srcset: `${dir}photo-f39732179-500.jpg 500w, ${dir}photo-f39732179-960.jpg 960w, ${dir}photo-f39732179.jpg 1280w`, w: 1280, h: 853, alt: "Instrutor ajusta o cinto de segurança de um trabalhador antes do trabalho em altura", pos: '55% 40%',
    autor: "National Institute for Occupational Safety and Health (NIOSH) from USA", licenca: 'Public domain', licencaUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', origem: "https://commons.wikimedia.org/wiki/File:Construction_worker_harness_(9253634989).jpg" },
  solda: { id: 'f114420573', src: `${dir}photo-f114420573-960.jpg`, srcset: `${dir}photo-f114420573-500.jpg 500w, ${dir}photo-f114420573-960.jpg 960w`, w: 960, h: 640, alt: "Soldador de máscara e luvas trabalhando em uma tubulação", pos: '60% 55%',
    autor: "Newfoundlandguy", licenca: 'CC BY-SA 4.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/4.0', origem: "https://commons.wikimedia.org/wiki/File:Welding_pipe.jpg" },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof FOTOS;
