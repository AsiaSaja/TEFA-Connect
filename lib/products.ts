export interface Product {
  id: number;
  slug: string;
  title: string;
  category: string;
  provider: string;
  rating: number;
  priceLabel: string;
  priceValue: number | null;
  stockStatus: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "smart-hydroponic-kit",
    title: "Smart Hydroponic Kit",
    category: "Pertanian",
    provider: "SMK N 1 Jakarta",
    rating: 4.8,
    priceLabel: "Rp 1.250.000",
    priceValue: 1250000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRZmKaQwjRppxIZKbyBzzZpmvFkOF6HfIedvhrl06f-IggjHJAaesdsaeYj497QOuNSHzYWIfVj7uFs-fISGVSabLdBnLYOd1V8jqfo8lkS_5HAZNYEzYpunZcGeN_6LNfVftXlC77YLDk_PYX--sa_1g2YobAvk_Ea2LCP3FFkfpZBThO9iKyRpWDetFU4_-fXPYzWVpyOvKLbJ-jRK1k0cRlij05IEgOPu0OrbQBBbVaSq3mHgwXzhlhFWRzdIEu57X-5u73KJY"
  },
  {
    id: 2,
    slug: "custom-batik-blazer",
    title: "Custom Batik Blazer",
    category: "Fashion",
    provider: "SMK N 4 Yogyakarta",
    rating: 4.9,
    priceLabel: "Rp 450.000",
    priceValue: 450000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC20wPCDC3kYWP7O3I7mebvpvs0IUsYb3fpSa_YexJC5eQ3wB1sPX9HGmqnhz-Kj7We5DtxeZRxc-Y9tcoLZbqG4_y4wA7siUZ3m6tmiNkA_mwULMcHniWw7NTLAcuE2btIvAsg7qyd9yAaHT7DsqIAmWif-rkGn6Lckeh6MokFoMDEXTQOYhJ1qteJEhbrT2Pvpb16geDXAZSRlGyFZWs8Zozmb6SXBshnI90ppO3f-uxrinDNDDU8kR3Cn02L7E-NDSY57YTgio"
  },
  {
    id: 3,
    slug: "organic-coffee-beans",
    title: "Organic Coffee Beans",
    category: "Kuliner",
    provider: "SMK N 2 Malang",
    rating: 4.7,
    priceLabel: "Rp 85.000",
    priceValue: 85000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJJyUMNfTeYHJfIVUNqvfDCR_2o7gAZhupYcZvdX5d8F5nDZgKOycGO3gRCFwr8muzBgC362IQkp0DcFRjs7Imyt7-Q4V5vPCN9kgSHLCQ6Bvc2Yo6pQVBFyX9Rsx7MpqAMjUogYBIkZRrgmhZzBPMrRmM707lPVp5h5NOd-V6FZfY9iOENoVO52VyxrsoL--QuTEMu6Ir7hNcflQr12cLo9PMIvHpaCs2XpsC7XK4-lKEADsGSUI7Q95wIjuLrZx1YCDzC7wDka0"
  },
  {
    id: 4,
    slug: "iot-weather-station",
    title: "IoT Weather Station",
    category: "IoT & Robotik",
    provider: "SMK Telkom Sandhy",
    rating: 5.0,
    priceLabel: "Rp 2.100.000",
    priceValue: 2100000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8"
  },
  {
    id: 5,
    slug: "industrial-gear-set",
    title: "Industrial Gear Set",
    category: "Otomotif",
    provider: "SMK N 1 Solo",
    rating: 4.6,
    priceLabel: "Rp 3.500.000",
    priceValue: 3500000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxTQSe1KgmO8LRNEYl3wB-HLILKbuATapKZgeKuVca0UFGcq-5LRP1ax8gV5fzhhLn8ApcN5eC4M1DKrgxgQkM_BU9uuKo7RXY4yo3EBQL4LLsL29l76fYwzTCL4S8Wpi4AfThEQnOZfzqT1EJKo74gbFtv34BXs3Oz0rC1qkZPLKDHXlf67OPiaj3CdSrat0S-lVtxTP3sIduYP0ryrpCBBXZibS91V7txlXsxAk4yW05RLv_1Gy9RqOWHyLPb5PZDkNa1lQmD00"
  },
  {
    id: 6,
    slug: "premium-packaging",
    title: "Premium Packaging",
    category: "Percetakan",
    provider: "SMK N 5 Bandung",
    rating: 4.8,
    priceLabel: "Rp 5.000",
    priceValue: 5000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiKsmqW50BDEfkvDaIRQPbgLp_fgdwfz3PyZC4cXH865klYg4GvvM6gEzo8wPERKdxkWrcvbqniI6a-ZKDbCtle783Ew0Hb3KdSwXgBccB9ShGbtV5AqlupmjsGKH81PGXgTYMZzZPzhoWQLkDOp4lfB19RK5q-nnXJdMR7SBh7t1ItnlWr90hdDyMompvitBbeW6sG1CYpnaZufgLp3dq3_KAYp9l2khJo6efiwSqzzou2hKdwM73YNWIL1okbygHCTxvb9iUM3I"
  },
  {
    id: 7,
    slug: "app-development",
    title: "App Development",
    category: "Produk Digital",
    provider: "SMK N 8 Semarang",
    rating: 4.9,
    priceLabel: "Mulai Rp 5jt",
    priceValue: 5000000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDATdOUXNmuxl0yMi9-ghhVsie-W2sFZGQzjsCIcbZJEgYyF1o1Eht2UBhTZmrJV_DZESxpdJ0NZ0gvl9b6Ef_oywpT3kUI4SBeUTA9rxeQ52rPymwv0t5LojUdrw5ctD1RBhbvkcI17yZHNepRavuQcNdDnEHRFJl4UZzT9_OetGzuWMwxMzCxw0dot2nbn2XMjhhZ3wmGlm9HyQgLw9CaLE7m3WoOAL5pDzu7WF41QHYI7o71IveWUW5gSyFDsrd5CDdrejNrs0g"
  },
  {
    id: 8,
    slug: "furniture-school-set",
    title: "Furniture School Set",
    category: "Jasa Produksi",
    provider: "SMK N 2 Jepara",
    rating: 4.7,
    priceLabel: "Hubungi Kami",
    priceValue: null,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBe1noMeLvocUAxGFgd2FKAYlnT5GPPg5qCddpkI4pmz1uFMpHcUDOkXj-yYmSdxMH2olgGJT2XrADynQtPwJZUqbVWig1o4Tr_jRafyyaICfdbUkxe4iGiDAdyHTSBqFQZb-D3XpT65FGw4duZkjY9_eJYm2PsnT3tWnAgcJ5Dl1R6CwTTJTsx7kjZDHg0nzG2qelhvfHy7wff4WXgEKRhcGvZIGYc1URHRykqfKHE1G0JQ8IDO2iw3JPzjH8qVGwcoJ-js1dnqjQ"
  },
  {
    id: 9,
    slug: "robotic-arm-kit-industrial-grade",
    title: "Robotic Arm Kit Industrial Grade",
    category: "Electronics",
    provider: "SMK Negeri 1 Surabaya",
    rating: 4.8,
    priceLabel: "Rp 4.500.000",
    priceValue: 4500000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ"
  },
  {
    id: 10,
    slug: "plc-trainer-kit-standard",
    title: "PLC Trainer Kit Standard",
    category: "Electronics",
    provider: "SMK Negeri 2 Surakarta",
    rating: 4.9,
    priceLabel: "Rp 12.000.000",
    priceValue: 12000000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDanixUnrKNxj3Cax_pshmOnZb4jvHz_7GBTK3r6ydOAAAEoD4uOVUYpsG6dhqbLJ9neZMfJwQeeehLGED21D_Dh6CNSpGBotvi6yEEikWMXPvIlMprVWqYlnlVkCIZXj7-9QNhC2o_X0hINsrC7ENkKBPIXj1qQAXcIHQwezHVWxW3-5RWDGnRZidYsFA2CIflisZK7xPKxbG_05e9yGINyZkspy-RlFsZXVCnpVXzfNSZ3OkG9ZndLm-O1n5VFV7st9gURDP7QJc"
  },
  {
    id: 11,
    slug: "iot-advanced-sensor-kit",
    title: "IoT Advanced Sensor Kit",
    category: "IoT",
    provider: "SMK Negeri 5 Malang",
    rating: 4.8,
    priceLabel: "Rp 1.850.000",
    priceValue: 1850000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfioHf9FixX3C9Ri6fT6T_tOJRnDCPEI0HI8lkJFZUPlz_1o8jJFowLFaHdXbHyChh2m3Fot59mERc6S83e2wUo1R0nLHOMq_wZb9_cCRW0kpuValxTSHZzCMtN9OiBuwUEQw4N32UFcZxbpI_WME0Cx9wXMyz4NM79aagCDlME1LkrAZcKJl2Jq3lLI3y5FIErH46KUTn14-zTnLtrIxWrUeiKTGxCsRrIEinOBGE3jQH7JDY9KfhWp8mCFhaLD6gmeOWQxXgAZU"
  },
  {
    id: 12,
    slug: "precision-3d-printer-smk-ed",
    title: "Precision 3D Printer SMK Edition",
    category: "3D Printing",
    provider: "SMK Negeri 7 Bandung",
    rating: 4.7,
    priceLabel: "Rp 8.500.000",
    priceValue: 8500000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClxLCsAb_1MlmfHWNj2BZpUBFWfVnJLuNKha33x_68k56uZOcl6lUxKgQJ9GNWBHSnQVZcK_yfRHUtEM3EWQUiqGz-DodTJuf4hqdUx7pBf6zMmw36YpoQ1y_31oSW7FT5FNl_vwf3wZ0OQ7B2DFYea8cVQfaKJDZJn_-yQ5O0r27An-N_PIKvQ7SYzPTJwpBiYSxyGaWwwQ6OmA79cSfxLHFcpJuV_kjO7H5W4mEIwaVwsSqmBEeqnW-av7Fjhph7oWWZ68RG7f4"
  },
  {
    id: 13,
    slug: "mobile-robot-autonomous",
    title: "Mobile Robot Autonomous",
    category: "Robotik",
    provider: "SMK Negeri 3 Yogyakarta",
    rating: 4.9,
    priceLabel: "Rp 6.750.000",
    priceValue: 6750000,
    stockStatus: "Tersedia",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU"
  }
];
