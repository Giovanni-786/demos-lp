// Fotografias do estilo "jade": stand-ins licenciados do Wikimedia Commons (photos.mjs search e
// fetch da skill design-taste-frontend) e do Unsplash (audiometria e laboratório), em public/assets/img/. Nenhuma é da clínica: cada uma
// deve ser trocada por uma foto própria (a lista está no relatório da conversão). Autor, licença
// e página de origem alimentam a página de créditos.
export interface Foto {
  id: string; src: string; srcset: string; w: number; h: number; alt: string; pos: string;
  autor: string; licenca: string; licencaUrl: string; origem: string;
  // foto da própria clínica (fica fora da página de créditos)
  propria?: boolean;
}

const dir = '/assets/img/';
export const FOTOS = {
  hero: { id: 'f79966238', src: `${dir}photo-f79966238-1280.jpg`, srcset: `${dir}photo-f79966238-500.jpg 500w, ${dir}photo-f79966238-960.jpg 960w, ${dir}photo-f79966238-1280.jpg 1280w`, w: 1280, h: 757, alt: "Aferição da pressão arterial no exame clínico, com estetoscópio e prancheta sobre a mesa", pos: '50% 50%',
    autor: "rawpixel.com", licenca: 'CC0', licencaUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en', origem: "https://commons.wikimedia.org/wiki/File:Blood_pressure_monitoring.jpg" },
  aso: { id: 'f4540951', src: `${dir}photo-f4540951.jpg`, srcset: `${dir}photo-f4540951-500.jpg 500w, ${dir}photo-f4540951-960.jpg 960w, ${dir}photo-f4540951.jpg 1280w`, w: 1280, h: 883, alt: "Estetoscópio em uso durante o exame clínico", pos: '60% 50%',
    autor: "Stethoscopes", licenca: 'CC BY-SA 3.0', licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0', origem: "https://commons.wikimedia.org/wiki/File:Stethoscope_in_use.jpg" },
  audiometria: { id: 'u-uyT0lsfimjI', src: `${dir}photo-u-uyT0lsfimjI-1280.jpg`, srcset: `${dir}photo-u-uyT0lsfimjI-500.jpg 500w, ${dir}photo-u-uyT0lsfimjI-960.jpg 960w, ${dir}photo-u-uyT0lsfimjI-1280.jpg 1280w`, w: 1280, h: 859, alt: "Pessoa de costas com fones de audiometria, levantando o dedo ao ouvir o som", pos: '78% 45%',
    autor: "Mark Paton", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/a-woman-wearing-headphones-pointing-to-the-side-uyT0lsfimjI" },
  laboratorio: { id: 'u-0jE8ynV4mis', src: `${dir}photo-u-0jE8ynV4mis-1280.jpg`, srcset: `${dir}photo-u-0jE8ynV4mis-500.jpg 500w, ${dir}photo-u-0jE8ynV4mis-960.jpg 960w, ${dir}photo-u-0jE8ynV4mis-1280.jpg 1280w`, w: 1280, h: 853, alt: "Tubos de coleta de sangue com tampas coloridas numa estante de laboratório", pos: '50% 50%',
    autor: "Testalize.me", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/blood-collection-tubes-in-laboratory-rack-0jE8ynV4mis" },
  ecg: { id: 'u-eqTmD-baDkU', src: `${dir}photo-u-eqTmD-baDkU-1280.jpg`, srcset: `${dir}photo-u-eqTmD-baDkU-500.jpg 500w, ${dir}photo-u-eqTmD-baDkU-960.jpg 960w, ${dir}photo-u-eqTmD-baDkU-1280.jpg 1280w`, w: 1280, h: 853, alt: "Traçado de eletrocardiograma impresso em papel milimetrado", pos: '50% 50%',
    autor: "Joachim Schnürle", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/a-close-up-of-a-medical-paper-with-a-graph-on-it-eqTmD-baDkU" },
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
  psico: { id: 'u-rG5elqddGzo', src: `${dir}photo-u-rG5elqddGzo-1280.jpg`, srcset: `${dir}photo-u-rG5elqddGzo-500.jpg 500w, ${dir}photo-u-rG5elqddGzo-960.jpg 960w, ${dir}photo-u-rG5elqddGzo-1280.jpg 1280w`, w: 1280, h: 720, alt: "Psicóloga com prancheta conversando com uma paciente durante a avaliação", pos: '35% 50%',
    autor: "Vitaly Gariev", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/two-women-talking-in-a-therapy-session-rG5elqddGzo" },
  eeg: { id: 'u-CCg37osralo', src: `${dir}photo-u-CCg37osralo-1280.jpg`, srcset: `${dir}photo-u-CCg37osralo-500.jpg 500w, ${dir}photo-u-CCg37osralo-960.jpg 960w, ${dir}photo-u-CCg37osralo-1280.jpg 1280w`, w: 1280, h: 853, alt: "Técnica posiciona os eletrodos do eletroencefalograma na cabeça de uma paciente", pos: '60% 40%',
    autor: "Mindfield Biosystems", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/CCg37osralo" },
  raiox: { id: 'u-tHS9j3HWT1s', src: `${dir}photo-u-tHS9j3HWT1s-1280.jpg`, srcset: `${dir}photo-u-tHS9j3HWT1s-500.jpg 500w, ${dir}photo-u-tHS9j3HWT1s-960.jpg 960w, ${dir}photo-u-tHS9j3HWT1s-1280.jpg 1280w`, w: 1280, h: 1025, alt: "Radiografia de tórax mostrando as costelas, os pulmões e o coração", pos: '50% 45%',
    autor: "Umanoide", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/chest-x-ray-of-rib-cage-tHS9j3HWT1s" },
  pulmao: { id: 'u-Pw9aFhc92P8', src: `${dir}photo-u-Pw9aFhc92P8-1280.jpg`, srcset: `${dir}photo-u-Pw9aFhc92P8-500.jpg 500w, ${dir}photo-u-Pw9aFhc92P8-960.jpg 960w, ${dir}photo-u-Pw9aFhc92P8-1280.jpg 1280w`, w: 1280, h: 720, alt: "Modelo anatômico dos pulmões e dos brônquios", pos: '30% 50%',
    autor: "Robina Weermeijer", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/selective-focus-photography-of-anatomy-lungs-Pw9aFhc92P8" },
  romberg: { id: 'u-X6twJhkKYRw', src: `${dir}photo-u-X6twJhkKYRw-1280.jpg`, srcset: `${dir}photo-u-X6twJhkKYRw-500.jpg 500w, ${dir}photo-u-X6twJhkKYRw-960.jpg 960w, ${dir}photo-u-X6twJhkKYRw-1280.jpg 1280w`, w: 1280, h: 853, alt: "Paciente em pé sobre uma plataforma de avaliação do equilíbrio", pos: '45% 55%',
    autor: "Neuro Equilibrium", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/X6twJhkKYRw" },
  brigada: { id: 'u-bPUvUVxPzGE', src: `${dir}photo-u-bPUvUVxPzGE-1280.jpg`, srcset: `${dir}photo-u-bPUvUVxPzGE-500.jpg 500w, ${dir}photo-u-bPUvUVxPzGE-960.jpg 960w, ${dir}photo-u-bPUvUVxPzGE-1280.jpg 1280w`, w: 1280, h: 1920, alt: "Bombeiros combatem um foco de incêndio com extintor durante um treinamento", pos: '60% 50%',
    autor: "Chandler Cruttenden", licenca: 'Licença Unsplash', licencaUrl: 'https://unsplash.com/license', origem: "https://unsplash.com/photos/a-group-of-firefighters-standing-around-a-fire-hydrant-bPUvUVxPzGE" },
  consultorio: { id: 'integracao-consultorio', src: `${dir}integracao-consultorio.jpg`, srcset: `${dir}integracao-consultorio-960.jpg 960w, ${dir}integracao-consultorio.jpg 1456w`, w: 1456, h: 812, alt: 'Consultório da clínica Integração Saúde Ocupacional, com a maca, a mesa de atendimento e o ar-condicionado', pos: '45% 55%',
    autor: 'Integração Saúde Ocupacional', licenca: 'Foto da clínica', licencaUrl: '', origem: '', propria: true },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof FOTOS;
