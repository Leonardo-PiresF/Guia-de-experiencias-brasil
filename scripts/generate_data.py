"""
Gerador de dados mockados - Guia de Experiências Brasil
Gera authors.json, categories.json, destinations.json, experiences.json e collections.json
Conteúdo fictício para o protótipo de alta fidelidade (PRD, item 36).
"""
import json
import random
import re

random.seed(42)

OUT_DIR = "/home/claude/guia-experiencias/src/data"

# Faixas de preço realistas por categoria (em reais, BRL).
# Categorias fora deste dicionário são gratuitas/não se aplicam preço
# (praias, mirantes e parques são espaços públicos no Brasil, normalmente
# sem cobrança de entrada) e recebem price = None.
CATEGORY_PRICE_RANGES = {
    "restaurantes": (35, 180),   # preço médio por pessoa
    "passeios": (70, 350),       # passeios e tours guiados
    "hoteis": (120, 650),        # diária
    "cafes": (12, 55),           # consumo médio
    "museus": (0, 40),           # muitos museus brasileiros têm entrada gratuita
}


def generate_price(category_slug: str) -> float | None:
    if category_slug not in CATEGORY_PRICE_RANGES:
        return None
    low, high = CATEGORY_PRICE_RANGES[category_slug]
    raw = random.uniform(low, high)
    return round(raw / 5) * 5  # arredonda para múltiplos de 5, preço mais "real"


def slugify(text: str) -> str:
    text = text.lower()
    replacements = {
        "á": "a", "à": "a", "ã": "a", "â": "a",
        "é": "e", "ê": "e",
        "í": "i",
        "ó": "o", "ô": "o", "õ": "o",
        "ú": "u", "ü": "u",
        "ç": "c",
    }
    for k, v in replacements.items():
        text = text.replace(k, v)
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"\s+", "-", text.strip())
    return text


AUTHORS = [
    {
        "id": "author-01",
        "name": "Lu & Bernardo",
        "bio": "Um casal apaixonado por estradas, mar de piscina e roteiros bem planejados. Viajam pelo Brasil há 6 anos registrando cada experiência que realmente vale a pena.",
        "avatar": "https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=200",
        "instagram": "https://instagram.com/guiaexperienciasbrasil",
    }
]

CATEGORIES = [
    {"slug": "restaurantes", "label": "Restaurantes", "icon": "UtensilsCrossed"},
    {"slug": "praias", "label": "Praias", "icon": "Waves"},
    {"slug": "passeios", "label": "Passeios", "icon": "Compass"},
    {"slug": "hoteis", "label": "Hotéis", "icon": "BedDouble"},
    {"slug": "cafes", "label": "Cafés", "icon": "Coffee"},
    {"slug": "museus", "label": "Museus", "icon": "Landmark"},
    {"slug": "mirantes", "label": "Mirantes", "icon": "Mountain"},
    {"slug": "parques", "label": "Parques", "icon": "Trees"},
]
CAT_BY_SLUG = {c["slug"]: c for c in CATEGORIES}

DESTINATIONS = [
    {
        "city": "Maceió", "state": "AL", "slug": "maceio",
        "highlight": "Piscinas naturais e um mar de tons impossíveis de esquecer.",
        "cover": "photo-1544550581-5f7ceaf7f992",
        "counts": {"praias": 2, "restaurantes": 2, "passeios": 2, "hoteis": 1, "cafes": 1, "mirantes": 1},
    },
    {
        "city": "Maragogi", "state": "AL", "slug": "maragogi",
        "highlight": "As galés mais famosas do litoral alagoano.",
        "cover": "photo-1590523277543-a94d2e4eb00b",
        "counts": {"praias": 2, "passeios": 2, "restaurantes": 1, "hoteis": 1},
    },
    {
        "city": "Porto de Galinhas", "state": "PE", "slug": "porto-de-galinhas",
        "highlight": "Piscinas naturais eleitas entre as melhores praias do Brasil.",
        "cover": "photo-1519046904884-53103b34b206",
        "counts": {"praias": 2, "passeios": 2, "restaurantes": 1, "hoteis": 1, "cafes": 1},
    },
    {
        "city": "Salvador", "state": "BA", "slug": "salvador",
        "highlight": "História, axé e uma gastronomia inigualável no Pelourinho.",
        "cover": "photo-1518639192441-8fce0a366e2e",
        "counts": {"passeios": 2, "museus": 2, "restaurantes": 2, "praias": 1, "mirantes": 1, "cafes": 1},
    },
    {
        "city": "Aracaju", "state": "SE", "slug": "aracaju",
        "highlight": "A capital que une orla, rio e tranquilidade.",
        "cover": "photo-1507525428034-b723cf961d3e",
        "counts": {"praias": 2, "restaurantes": 2, "passeios": 1, "parques": 1},
    },
    {
        "city": "Gramado", "state": "RS", "slug": "gramado",
        "highlight": "Charme europeu, chocolate e clima de serra o ano inteiro.",
        "cover": "photo-1601921004143-2d8a2b3b3f3f",
        "counts": {"cafes": 2, "restaurantes": 2, "passeios": 2, "hoteis": 1, "mirantes": 1},
    },
    {
        "city": "Rio de Janeiro", "state": "RJ", "slug": "rio-de-janeiro",
        "highlight": "Montanha, mar e cidade se misturam como em nenhum outro lugar.",
        "cover": "photo-1483729558449-99ef09a8c325",
        "counts": {"mirantes": 2, "praias": 2, "museus": 1, "passeios": 2, "restaurantes": 1, "parques": 1},
    },
    {
        "city": "São Paulo", "state": "SP", "slug": "sao-paulo",
        "highlight": "A capital gastronômica e cultural mais intensa do país.",
        "cover": "photo-1543059080-f9b1272213d5",
        "counts": {"restaurantes": 2, "museus": 2, "cafes": 1, "parques": 1},
    },
]

# Templates por categoria: (fragmento de título, short_desc, description, tags extras)
TEMPLATES = {
    "praias": [
        ("Piscinas Naturais de {city}", "Águas claras e mornas, ideais para snorkel em família.",
         "Um mergulho nas piscinas naturais de {city} é daquelas experiências que ficam na memória. A maré baixa revela um mar de tons turquesa, com peixinhos coloridos e uma calmaria que convida a ficar horas na água.",
         ["mar calmo", "snorkel", "família"]),
        ("Praia do Sunset em {city}", "O pôr do sol mais fotografado da região.",
         "Poucos lugares em {city} entregam um entardecer tão intenso quanto esta praia. Areia branca, coqueiros inclinados e um horizonte que muda de cor a cada minuto. Vale chegar uma hora antes do sol se pôr.",
         ["pôr do sol", "romântico", "fotos"]),
    ],
    "restaurantes": [
        ("Recanto do Mar em {city}", "Frutos do mar frescos com vista para o oceano.",
         "Uma casa simples em {city} que serve um dos melhores peixes grelhados da região. O cardápio muda com a pesca do dia e o atendimento é daquele jeito caseiro que faz o cliente voltar sempre que passa pela cidade.",
         ["frutos do mar", "vista pro mar", "tradicional"]),
        ("Sabor Local de {city}", "Comida regional feita como a da vó.",
         "Este restaurante em {city} preserva receitas passadas de geração em geração. O ambiente é despretensioso, mas o sabor surpreende quem espera algo genérico. Cada prato conta uma história local.",
         ["comida regional", "tradicional", "custo-benefício"]),
    ],
    "passeios": [
        ("Passeio de Catamarã em {city}", "Um dia inteiro navegando pelas águas mais bonitas da costa.",
         "O passeio de catamarã saindo de {city} passa por recifes, piscinas naturais e pequenas enseadas que só são acessíveis de barco. Inclui paradas para banho e um almoço a bordo, perfeito para grupos e casais.",
         ["barco", "aventura", "dia inteiro"]),
        ("Trilha Panorâmica de {city}", "Caminhada leve com vistas de tirar o fôlego.",
         "A trilha em {city} é acessível mesmo para quem não tem costume de caminhar, e recompensa com mirantes naturais ao longo do caminho. Melhor horário: início da manhã, para fugir do calor e da luz mais dura.",
         ["trilha", "natureza", "vista"]),
    ],
    "hoteis": [
        ("Pousada Vista Mar em {city}", "Conforto simples a poucos passos da areia.",
         "Uma pousada familiar em {city}, com quartos amplos e uma varanda voltada para o mar. Não tem luxo de resort, mas o custo-benefício e a localização compensam qualquer detalhe mais simples.",
         ["pé na areia", "familiar", "custo-benefício"]),
    ],
    "cafes": [
        ("Café Central de {city}", "Grãos especiais e um ambiente aconchegante.",
         "Escondido em uma rua tranquila de {city}, este café serve um dos melhores cappuccinos da cidade. O espaço é pequeno, decorado com bom gosto, e vira ponto de encontro de quem trabalha remoto pela manhã.",
         ["café especial", "aconchegante", "wifi"]),
    ],
    "museus": [
        ("Casa da Memória de {city}", "Um mergulho na história local em poucas salas.",
         "O acervo deste museu em {city} é pequeno, mas muito bem curado. Em menos de uma hora é possível entender boa parte da formação cultural da cidade, com peças originais e relatos emocionantes.",
         ["cultura", "história", "indoor"]),
    ],
    "mirantes": [
        ("Mirante do Horizonte de {city}", "A vista mais completa da cidade, em 360°.",
         "Subir até este mirante em {city} exige um pouco de fôlego, mas a vista compensa cada degrau. Ao entardecer, a cidade se ilumina aos poucos enquanto o céu ganha tons de laranja e rosa.",
         ["vista panorâmica", "pôr do sol", "fotos"]),
    ],
    "parques": [
        ("Parque das Águas de {city}", "Área verde extensa, ideal para um piquenique em família.",
         "O parque em {city} tem trilhas leves, espaço para as crianças correrem e lagos tranquilos. É o tipo de lugar que os moradores locais frequentam todo fim de semana, mas poucos turistas conhecem.",
         ["família", "natureza", "piquenique"]),
    ],
}

IDEAL_FOR_POOL = ["casais", "famílias", "grupos de amigos", "viajantes solo", "quem busca tranquilidade"]

# Pool de fotos por categoria (Unsplash), usadas para compor a galeria de cada
# experiência junto com a foto de capa da cidade, dá mais variedade visual
# do que repetir a mesma imagem da cidade em todas as fotos.
CATEGORY_IMAGES = {
    "restaurantes": ["photo-1517248135467-4c7edcad34c4", "photo-1414235077428-338989a2e8c0"],
    "praias": ["photo-1507525428034-b723cf961d3e", "photo-1519046904884-53103b34b206"],
    "passeios": ["photo-1533104816931-20fa691ff6ca", "photo-1502680390469-be75c86b636f"],
    "hoteis": ["photo-1566073771259-6a8506099945", "photo-1582719478250-c89cae4dc85b"],
    "cafes": ["photo-1495474472287-4d71bcdd2085", "photo-1447933601403-0c6688de566e"],
    "museus": ["photo-1518998053901-5348d3961a04", "photo-1554907984-15263bfd63bd"],
    "mirantes": ["photo-1506905925346-21bda4d32df4", "photo-1476514525535-07fb3b4ae5f1"],
    "parques": ["photo-1441974231531-c6227db76b6e", "photo-1519331379826-f10be5486c6f"],
}

experiences = []
exp_counter = 1

for dest in DESTINATIONS:
    city = dest["city"]
    for cat_slug, count in dest["counts"].items():
        templates = TEMPLATES[cat_slug]
        for i in range(count):
            tpl = templates[i % len(templates)]
            title = tpl[0].format(city=city)
            short_desc = tpl[1]
            desc = tpl[2].format(city=city)
            extra_tags = tpl[3]

            overall = round(random.uniform(7.6, 9.8), 1)
            cost = round(random.uniform(6.5, 9.5), 1)
            location = round(random.uniform(7.0, 9.9), 1)
            atmosphere = round(random.uniform(7.0, 9.7), 1)

            exp_id = f"exp-{exp_counter:03d}"
            slug = slugify(f"{title}-{exp_counter}")

            exp = {
                "id": exp_id,
                "slug": slug,
                "title": title,
                "description": desc,
                "shortDescription": short_desc,
                "city": city,
                "state": dest["state"],
                "category": cat_slug,
                "tags": extra_tags,
                "images": [
                    f"https://images.unsplash.com/{dest['cover']}?q=80&w=1200",
                    *[f"https://images.unsplash.com/{img_id}?q=80&w=1200" for img_id in CATEGORY_IMAGES[cat_slug]],
                ],
                "videoPlaceholder": f"https://images.unsplash.com/{dest['cover']}?q=80&w=800",
                "score": {
                    "overall": overall,
                    "costBenefit": cost,
                    "location": location,
                    "atmosphere": atmosphere,
                    "wouldReturn": overall >= 8.2,
                    "idealFor": random.sample(IDEAL_FOR_POOL, k=2),
                    "highlights": [
                        "Atendimento atencioso e cuidadoso",
                        "Localização de fácil acesso",
                    ],
                    "warnings": [
                        "Pode ficar cheio em alta temporada",
                    ],
                },
                "info": {
                    "address": f"{city} - {dest['state']}",
                    "coordinates": [
                        round(random.uniform(-30.0, -8.0), 4),
                        round(random.uniform(-46.5, -35.0), 4),
                    ],
                    "price": generate_price(cat_slug),
                    "openingHours": "08:00 – 18:00",
                    "instagram": "https://instagram.com",
                    "whatsapp": "https://wa.me/5582000000000",
                },
                "difficulty": "facil" if cat_slug in ("praias", "cafes", "restaurantes") else random.choice(["facil", "moderado"]),
                "accessibility": random.choice(["total", "parcial", "parcial", "nenhuma"]),
                "petFriendly": random.choice([True, True, False]),
                "parking": random.choice([True, False]),
                "reservationRequired": cat_slug in ("restaurantes", "hoteis"),
                "estimatedVisitDuration": {
                    "praias": "3h", "restaurantes": "1h30", "passeios": "5h",
                    "hoteis": "1 diária", "cafes": "1h", "museus": "1h",
                    "mirantes": "1h", "parques": "2h",
                }[cat_slug],
                "authorId": "author-01",
                "badges": [],
                "featured": False,
                "special": False,
                "publishedAt": "2026-05-01",
                "relatedIds": [],
            }
            experiences.append(exp)
            exp_counter += 1

# ---- Badges (regra: no máximo 1 por experiência) ----
sorted_by_score = sorted(experiences, key=lambda e: e["score"]["overall"], reverse=True)
sorted_by_score[0]["badges"] = ["guide-pick"]
for e in sorted_by_score[1:4]:
    e["badges"] = ["trending"]

mirantes = [e for e in experiences if e["category"] == "mirantes"]
for e in mirantes[:2]:
    if not e["badges"]:
        e["badges"] = ["best-view"]

cafes_museus = [e for e in experiences if e["category"] in ("cafes", "museus") and not e["badges"]]
for e in cafes_museus[:3]:
    e["badges"] = ["hidden-gem"]

family_pool = [e for e in experiences if e["category"] in ("parques", "praias") and not e["badges"]]
for e in family_pool[:3]:
    e["badges"] = ["family"]

value_pool = [e for e in experiences if e["category"] in ("hoteis", "restaurantes") and not e["badges"] and e["score"]["costBenefit"] >= 8.5]
for e in value_pool[:3]:
    e["badges"] = ["value"]

romantic_pool = [e for e in experiences if e["category"] in ("praias", "restaurantes") and not e["badges"]]
for e in romantic_pool[:2]:
    e["badges"] = ["romantic"]

team_fav_pool = [e for e in experiences if not e["badges"]]
random.shuffle(team_fav_pool)
for e in team_fav_pool[:2]:
    e["badges"] = ["team-fav"]

# featured / special flags
for e in sorted_by_score[:8]:
    e["featured"] = True
for e in sorted_by_score[8:14]:
    e["special"] = True

# relatedIds: 4 outras experiências da mesma cidade
by_city = {}
for e in experiences:
    by_city.setdefault(e["city"], []).append(e["id"])
for e in experiences:
    same_city = [i for i in by_city[e["city"]] if i != e["id"]]
    e["relatedIds"] = random.sample(same_city, k=min(4, len(same_city)))

# ---- categories.json com contagem real ----
cat_counts = {c["slug"]: 0 for c in CATEGORIES}
for e in experiences:
    cat_counts[e["category"]] += 1
categories_out = [
    {**c, "experienceCount": cat_counts[c["slug"]]} for c in CATEGORIES
]

# ---- destinations.json ----
dest_counts = {d["slug"]: 0 for d in DESTINATIONS}
for e in experiences:
    slug = next(d["slug"] for d in DESTINATIONS if d["city"] == e["city"])
    dest_counts[slug] += 1

destinations_out = [
    {
        "id": f"dest-{i+1:02d}",
        "slug": d["slug"],
        "city": d["city"],
        "state": d["state"],
        "coverImage": f"https://images.unsplash.com/{d['cover']}?q=80&w=1200",
        "experienceCount": dest_counts[d["slug"]],
        "highlight": d["highlight"],
    }
    for i, d in enumerate(DESTINATIONS)
]

# ---- collections.json ----
def exp_ids_for(city=None, category=None, k=5):
    pool = [e for e in experiences if (city is None or e["city"] == city) and (category is None or e["category"] == category)]
    pool = [e["id"] for e in pool]
    return pool[:k] if len(pool) >= k else pool

def exp_ids_multi_city(cities, category=None, k=6):
    pool = [e for e in experiences if e["city"] in cities and (category is None or e["category"] == category)]
    return [e["id"] for e in pool][:k]

collections = [
    {
        "id": "col-01", "slug": "roteiro-3-dias-maceio",
        "title": "Roteiro de 3 dias em Maceió",
        "description": "Um roteiro enxuto para quem quer sentir o melhor de Maceió sem pressa: praias, gastronomia local e um pôr do sol inesquecível.",
        "coverImage": "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Maceió", k=6),
        "city": "Maceió",
        "estimatedBudget": "R$ 1.500",
        "idealDuration": "3 dias",
        "bestSeason": "Setembro",
    },
    {
        "id": "col-02", "slug": "praias-por-do-sol",
        "title": "Melhores praias para pôr do sol",
        "description": "Uma seleção de praias onde o entardecer rouba a cena. Vale reservar o fim da tarde para cada uma delas.",
        "coverImage": "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1200",
        "experienceIds": exp_ids_multi_city(["Maceió", "Maragogi", "Porto de Galinhas"], category="praias", k=6),
        "estimatedBudget": None,
        "idealDuration": None,
        "bestSeason": "Ano todo",
    },
    {
        "id": "col-03", "slug": "romantico-salvador",
        "title": "Lugares românticos em Salvador",
        "description": "Passeios e restaurantes com aquele clima de casal, no meio da energia única de Salvador.",
        "coverImage": "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Salvador", k=5),
        "city": "Salvador",
        "estimatedBudget": "R$ 1.200",
        "idealDuration": "2 dias",
        "bestSeason": "Junho",
    },
    {
        "id": "col-04", "slug": "cafes-charme-gramado",
        "title": "Cafés e charme em Gramado",
        "description": "Um giro pelos cafés mais aconchegantes da serra gaúcha, ideal para dias frios.",
        "coverImage": "https://images.unsplash.com/photo-1601921004143-2d8a2b3b3f3f?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Gramado", k=5),
        "city": "Gramado",
        "estimatedBudget": "R$ 900",
        "idealDuration": "2 dias",
        "bestSeason": "Julho",
    },
    {
        "id": "col-05", "slug": "mirantes-rio-de-janeiro",
        "title": "Mirantes imperdíveis no Rio de Janeiro",
        "description": "As vistas mais icônicas da cidade maravilhosa, para quem não abre mão de uma boa fotografia.",
        "coverImage": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Rio de Janeiro", k=5),
        "city": "Rio de Janeiro",
        "estimatedBudget": "R$ 1.800",
        "idealDuration": "3 dias",
        "bestSeason": "Outubro",
    },
    {
        "id": "col-06", "slug": "economica-aracaju",
        "title": "Viagem econômica em Aracaju",
        "description": "Como aproveitar o melhor da orla de Aracaju gastando pouco, sem abrir mão da qualidade.",
        "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Aracaju", k=5),
        "city": "Aracaju",
        "estimatedBudget": "R$ 700",
        "idealDuration": "2 dias",
        "bestSeason": "Ano todo",
    },
    {
        "id": "col-07", "slug": "gastronomico-sao-paulo",
        "title": "Roteiro gastronômico em São Paulo",
        "description": "Da cozinha de bairro aos clássicos consagrados, um roteiro para quem viaja com o estômago em primeiro lugar.",
        "coverImage": "https://images.unsplash.com/photo-1543059080-f9b1272213d5?q=80&w=1200",
        "experienceIds": exp_ids_for(city="São Paulo", k=5),
        "city": "São Paulo",
        "estimatedBudget": "R$ 1.000",
        "idealDuration": "2 dias",
        "bestSeason": "Ano todo",
    },
    {
        "id": "col-08", "slug": "joias-escondidas-porto-de-galinhas",
        "title": "Joias escondidas de Porto de Galinhas",
        "description": "Além das piscinas naturais mais famosas, os cantos de Porto de Galinhas que poucos turistas visitam.",
        "coverImage": "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200",
        "experienceIds": exp_ids_for(city="Porto de Galinhas", k=5),
        "city": "Porto de Galinhas",
        "estimatedBudget": "R$ 1.100",
        "idealDuration": "3 dias",
        "bestSeason": "Setembro",
    },
]

# ---- Escrita dos arquivos ----
with open(f"{OUT_DIR}/authors.json", "w", encoding="utf-8") as f:
    json.dump(AUTHORS, f, ensure_ascii=False, indent=2)

with open(f"{OUT_DIR}/categories.json", "w", encoding="utf-8") as f:
    json.dump(categories_out, f, ensure_ascii=False, indent=2)

with open(f"{OUT_DIR}/destinations.json", "w", encoding="utf-8") as f:
    json.dump(destinations_out, f, ensure_ascii=False, indent=2)

with open(f"{OUT_DIR}/experiences.json", "w", encoding="utf-8") as f:
    json.dump(experiences, f, ensure_ascii=False, indent=2)

with open(f"{OUT_DIR}/collections.json", "w", encoding="utf-8") as f:
    json.dump(collections, f, ensure_ascii=False, indent=2)

print(f"OK - {len(experiences)} experiências geradas em {len(DESTINATIONS)} cidades.")
print(f"Categorias: {cat_counts}")
