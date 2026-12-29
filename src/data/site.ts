export type PizzaCategory = "classica" | "especial";

export type Pizza = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: PizzaCategory;
  tag?: string;
};

export type Filter = {
  id: "todas" | PizzaCategory;
  label: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  neighborhood: string;
  initials: string;
  favorite: string;
};

export const BRAND = {
  name: "Bella Vida",
  fullName: "Pizzaria Bella Vida",
  since: 2009,
};

export const CONTACT = {
  address: "Rua das Pizzas, 123 — Centro",
  city: "São Paulo, SP",
  phoneDisplay: "(11) 99999-9999",
  phoneHref: "tel:+5511999999999",
  whatsappNumber: "5511999999999",
  hoursShort: "Todos os dias · 18h às 23h",
  hoursOpen: 18,
  hoursClose: 23,
  timeZone: "America/Sao_Paulo",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua das Pizzas, 123 - Centro, São Paulo - SP"),
  socials: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/",
  },
};

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "O ritual", href: "#ritual" },
  { label: "História", href: "#historia" },
  { label: "Contato", href: "#contato" },
];

export const FILTERS: Filter[] = [
  { id: "todas", label: "Todas" },
  { id: "classica", label: "Clássicas" },
  { id: "especial", label: "Especiais" },
];

export const PIZZAS: Pizza[] = [
  {
    id: 1,
    name: "Margherita",
    description: "Molho de tomate pelati, mussarela fresca, manjericão e azeite extravirgem.",
    price: 45,
    image: "/img/pizza-01.webp",
    category: "classica",
    tag: "Mais pedida",
  },
  {
    id: 2,
    name: "Pepperoni",
    description: "Molho de tomate, mussarela e pepperoni artesanal levemente picante.",
    price: 50,
    image: "/img/pizza-02.webp",
    category: "classica",
  },
  {
    id: 3,
    name: "Quattro Formaggi",
    description: "Mussarela, gorgonzola, parmesão e provolone sobre massa de longa fermentação.",
    price: 55,
    image: "/img/pizza-03.webp",
    category: "especial",
    tag: "Da casa",
  },
  {
    id: 4,
    name: "Calabresa",
    description: "Calabresa fatiada, cebola roxa, mussarela e azeitonas pretas.",
    price: 48,
    image: "/img/pizza-04.webp",
    category: "classica",
  },
  {
    id: 5,
    name: "Portuguesa",
    description: "Presunto, ovos, cebola, azeitonas e mussarela — do jeito que nasceu em São Paulo.",
    price: 52,
    image: "/img/pizza-05.webp",
    category: "classica",
  },
  {
    id: 6,
    name: "Vegetariana",
    description: "Tomate, pimentão, cebola roxa, cogumelos frescos e mussarela.",
    price: 47,
    image: "/img/pizza-06.webp",
    category: "especial",
  },
];

export const RITUAL_STEPS = [
  {
    number: "01",
    title: "48 horas de fermentação",
    text: "Nossa massa descansa em fermentação natural até ficar leve, aerada e fácil de digerir.",
  },
  {
    number: "02",
    title: "Forno a lenha, 450 °C",
    text: "Noventa segundos de fogo alto para uma borda crocante e um miolo macio por dentro.",
  },
  {
    number: "03",
    title: "Ingredientes de origem",
    text: "Tomate italiano, mussarela fresca e produtos de fornecedores que a gente conhece pelo nome.",
  },
];

export const ABOUT_FEATURES = [
  {
    icon: "wheat" as const,
    title: "Massa artesanal",
    text: "Fermentação natural de 48 horas, leve e fácil de digerir.",
  },
  {
    icon: "flame" as const,
    title: "Forno a lenha",
    text: "Assada a 450 °C por 90 segundos, como manda a tradição.",
  },
  {
    icon: "heart" as const,
    title: "Ingredientes selecionados",
    text: "Tomate italiano, mussarela fresca e fornecedores da região.",
  },
];

export type Stat = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

export const STATS: Stat[] = [
  { value: 15, suffix: "+", label: "Anos de tradição" },
  { value: 50, suffix: "+", label: "Sabores no cardápio" },
  { value: 10, suffix: " mil+", label: "Clientes atendidos" },
  { value: 4.9, decimals: 1, label: "Avaliação média" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "A massa é leve de um jeito que impressiona. Pedimos a Margherita e a Quattro Formaggi, e a mesa ficou em silêncio até a última fatia.",
    name: "Mariana Duarte",
    neighborhood: "Vila Madalena",
    initials: "MD",
    favorite: "Margherita",
  },
  {
    quote:
      "Quando a pizza chegou, dava para sentir o cheiro do manjericão e da borda saída do forno. Virou nosso programa de sexta-feira.",
    name: "Rafael Nogueira",
    neighborhood: "Pinheiros",
    initials: "RN",
    favorite: "Quattro Formaggi",
  },
  {
    quote:
      "Atendimento atencioso, ambiente gostoso e uma Portuguesa impecável. Dá para ver o cuidado em cada detalhe — inclusive na sobremesa.",
    name: "Camila Ferraz",
    neighborhood: "Perdizes",
    initials: "CF",
    favorite: "Portuguesa",
  },
  {
    quote:
      "Pedi pelo delivery e chegou quentinha, crocante do jeito que tem que ser. A Calabresa com cebola roxa é covardia de tão boa.",
    name: "Thiago Almeida",
    neighborhood: "Higienópolis",
    initials: "TA",
    favorite: "Calabresa",
  },
  {
    quote:
      "Levo clientes para jantar aqui há anos. A Bella Vida é o lugar onde eu tenho certeza de que todo mundo vai sair satisfeito.",
    name: "Juliana Prado",
    neighborhood: "Jardins",
    initials: "JP",
    favorite: "Pepperoni",
  },
  {
    quote:
      "Mesmo para quem não come carne, a Vegetariana é surpreendente: ingredientes frescos e um sabor que não deve nada às clássicas.",
    name: "Bruno Salles",
    neighborhood: "Sumaré",
    initials: "BS",
    favorite: "Vegetariana",
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type OpenStatus = { open: boolean; label: string; detail: string };

/** Horário de funcionamento: todos os dias, 18h às 23h (America/Sao_Paulo). */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CONTACT.timeZone,
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const minutes = hour * 60 + minute;
  const openMin = CONTACT.hoursOpen * 60;
  const closeMin = CONTACT.hoursClose * 60;
  const open = minutes >= openMin && minutes < closeMin;

  if (open) {
    return {
      open: true,
      label: "Aberto agora",
      detail: `Fechamos às ${CONTACT.hoursClose}h`,
    };
  }
  if (minutes < openMin) {
    return {
      open: false,
      label: "Fechado agora",
      detail: `Abrimos hoje às ${CONTACT.hoursOpen}h`,
    };
  }
  return {
    open: false,
    label: "Fechado agora",
    detail: `Abrimos amanhã às ${CONTACT.hoursOpen}h`,
  };
}
