const menuData = {
  restaurant: {
    name: "Café Atlas",
    tagline: {
      en: "Marrakech Luxury Café & Bistro",
      fr: "Café & Bistro de Luxe à Marrakech",
      ar: "مقهى ومطعم فاخر بمراكش"
    },
    currency: "MAD",
    currencySymbol: {
      en: "MAD",
      fr: "DH",
      ar: "د.م."
    }
  },
  categories: [
    {
      id: "breakfast",
      name: {
        en: "Breakfast & Brunch",
        fr: "Petit-Déjeuner & Brunch",
        ar: "فطور الصباح والبرنش"
      },
      icon: "fa-sun"
    },
    {
      id: "moroccan_classics",
      name: {
        en: "Moroccan Classics",
        fr: "Classiques Marocains",
        ar: "أطباق مغربية أصيلة"
      },
      icon: "fa-utensils"
    },
    {
      id: "specialty_coffee",
      name: {
        en: "Specialty Coffee",
        fr: "Cafés de Spécialité",
        ar: "قهوة مختصة"
      },
      icon: "fa-mug-hot"
    },
    {
      id: "juices_desserts",
      name: {
        en: "Fresh Juices & Desserts",
        fr: "Jus Frais & Pâtisseries",
        ar: "عصائر طازجة وحلويات"
      },
      icon: "fa-ice-cream"
    }
  ],
  items: [
    /* --- Breakfast --- */
    {
      id: "bf-01",
      categoryId: "breakfast",
      price: 110,
      available: true,
      image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Atlas Royal Sunrise",
          description: "Poached organic eggs, avocado cream, artisanal amlou spread, goat cheese from the High Atlas, and warm msemen."
        },
        fr: {
          name: "Matin Royal de l'Atlas",
          description: "Œufs bio pochés, purée d'avocat, amlou artisanal, chèvre frais du Haut Atlas et msemen croustillant doré au miel."
        },
        ar: {
          name: "فطور أطلس الملكي",
          description: "بيض بلدي مسلوق، كريمة الأفوكادو، أملو تقليدي، جبن ماعز طازج من جبال الأطلس، ومسمن مغربي ساخن بالعسل."
        }
      }
    },
    {
      id: "bf-02",
      categoryId: "breakfast",
      price: 85,
      available: true,
      image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular", "Spicy"],
      translations: {
        en: {
          name: "Marrakech Shakshuka Skillet",
          description: "Slow-simmered spiced vine tomatoes, sweet peppers, cumin, harissa oil, farm eggs, and fresh herb garnishing."
        },
        fr: {
          name: "Chakchouka Maison de Marrakech",
          description: "Tomates mijotées aux poivrons doux, cumin, filet d'huile pimentée à la harissa, œufs frais de ferme et coriandre."
        },
        ar: {
          name: "شكشوكة مراكشية تقليدية",
          description: "طماطم معتقة مع فلفل حلو، كمون، لمسة هريسة حارة، بيض بلدي طازج مع أعشاب عطرية."
        }
      }
    },
    {
      id: "bf-03",
      categoryId: "breakfast",
      price: 95,
      available: true,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      tags: ["Vegan"],
      translations: {
        en: {
          name: "Majorelle Granola Bowl",
          description: "Organic almond-chia pudding, fresh dragon fruit, berries, roasted walnuts, Medina dates, and pure date blossom syrup."
        },
        fr: {
          name: "Bol Granola Majorelle",
          description: "Pudding de chia au lait d'amande, fruits du dragon, baies fraîches, noix torréfiées, dattes Medjool et sirop de fleur."
        },
        ar: {
          name: "وعاء جرانولا ماجوريل",
          description: "بودينغ الشيا وحليب اللوز، فاكهة التنين، توت بري، جوز محمص، تمر المجهول الفاخر مع رحيق الزهور."
        }
      }
    },
    {
      id: "bf-04",
      categoryId: "breakfast",
      price: 75,
      available: true,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Artisanal Baker's Basket",
          description: "Crispy harcha semolina bread, baghrir honeycomb pancakes, French croissants, fig jam, pure thyme honey, and cultured butter."
        },
        fr: {
          name: "Panier du Boulanger Gourmet",
          description: "Harcha fondante, crêpes mille trous baghrir, viennoiseries dorées, confiture de figues, miel sauvage de thym et beurre fermier."
        },
        ar: {
          name: "سلة المخبوزات الحرفية",
          description: "حرشة طرية، بغرير شهي، كرواسون فرنسي، مربى التين، عسل الزعتر الجبلي النقي وزبدة بلدية."
        }
      }
    },

    /* --- Moroccan Classics --- */
    {
      id: "mc-01",
      categoryId: "moroccan_classics",
      price: 165,
      available: true,
      image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Royal Lamb Shank Tagine",
          description: "Tender slow-cooked Atlas lamb shank, caramelized barkook prunes, toasted almonds, sesame seeds, and saffron broth."
        },
        fr: {
          name: "Tajine d'Agneau Princier aux Pruneaux",
          description: "Souris d'agneau fondante mijotée au safran de Taliouine, pruneaux caramélisés, amandes effilées grillées et sésame doré."
        },
        ar: {
          name: "طاجين لحم الخروف الملكي بالبرقوق",
          description: "لحم خروف أطلسي مطهو على مهل بزعفران تاليوين، مع برقوق معسل، لوز محمص وسمسم ذهبي."
        }
      }
    },
    {
      id: "mc-02",
      categoryId: "moroccan_classics",
      price: 145,
      available: true,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Pastilla Sublime de Fès",
          description: "Flaky warkha pastry layered with tender spiced chicken, orange blossom water, cinnamon, and crunchy crushed almonds."
        },
        fr: {
          name: "Pastilla Fassie d'Exception",
          description: "Feuilletage ultra-croustillant garni d'effiloché de volaille aux épices douces, eau de fleur d'oranger, amandes concassées et cannelle."
        },
        ar: {
          name: "بسطيلة فاس الفاخرة",
          description: "ورقة بسطيلة مقرمشة ومحشوة بالدجاج المتبل، ماء زهر البرتقال، قرفة ولوز محمص مقرمش."
        }
      }
    },
    {
      id: "mc-03",
      categoryId: "moroccan_classics",
      price: 135,
      available: true,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
      tags: ["Vegan"],
      translations: {
        en: {
          name: "Imperial Seven Vegetables Couscous",
          description: "Steamed fine semolina with sweet pumpkin, zucchini, baby turnips, chickpeas, caramelized Tfaya onions, and rich vegetable bouillon."
        },
        fr: {
          name: "Couscous Impérial aux Sept Légumes",
          description: "Semoule extra-fine travaillée à l'huile d'olive, légumes du soleil, pois chiches fondants, tfaya confite aux raisins et bouillon infusé."
        },
        ar: {
          name: "كسكس ملكي بالسبع خضار والتفاية",
          description: "سميد رقيق مبخر بزيت الزيتون البكر، سبع خضار موسمية، حمص طري وتفاية بصل وزبيب معسلة."
        }
      }
    },
    {
      id: "mc-04",
      categoryId: "moroccan_classics",
      price: 155,
      available: true,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      tags: ["Spicy"],
      translations: {
        en: {
          name: "Tangia Marrakchia Cuite au Four",
          description: "Traditional terracotta clay-pot beef slowly baked over hot embers with preserved lemons, aged smen butter, garlic, and cumin."
        },
        fr: {
          name: "Authentique Tanjia Marrakchia",
          description: "Jarret de bœuf confit à l'étouffée dans sa jarre en terre cuite, citrons confits beldi, smen d'antan, ail et cumin torréfié."
        },
        ar: {
          name: "طنجية مراكشية أصيلة",
          description: "لحم بقري متبل بالليمون المصير، سمن بلدي حار، ثوم وكمون، مطبوخ في الفرناتشي على نار الجمر الهادئة."
        }
      }
    },

    /* --- Specialty Coffee --- */
    {
      id: "sc-01",
      categoryId: "specialty_coffee",
      price: 45,
      available: true,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Café Atlas Signature Nous-Nous",
          description: "Traditional half espresso, half velvety microfoam milk, subtly infused with orange blossom nectar and cinnamon dust."
        },
        fr: {
          name: "Nous-Nous Signature de l'Atlas",
          description: "L'iconique moitié espresso, moitié lait texturé velouté, délicatement parfumé à la fleur d'oranger et saupoudré de cannelle."
        },
        ar: {
          name: "قهوة نص-نص أطلس الخاصة",
          description: "القهوة المغربية التقليدية الشهيرة: نصف إسبريسو غني ونصف حليب مخملي بنسمة ماء الزهر ولمسة قرفة."
        }
      }
    },
    {
      id: "sc-02",
      categoryId: "specialty_coffee",
      price: 52,
      available: true,
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
      tags: ["Spicy"],
      translations: {
        en: {
          name: "Spiced Medina Roast Latte",
          description: "Single origin Ethiopian espresso blend, steamed whole oat milk, green cardamom pod infusion, ginger note, and nutmeg."
        },
        fr: {
          name: "Latte Épicé de la Médina",
          description: "Espresso pure origine d'Éthiopie, lait d'avoine soyeux, infusion de cardamome verte, touche de gingembre et muscade."
        },
        ar: {
          name: "لاتيه المدينة المعطر بالتوابل",
          description: "إسبريسو إثيوبي مختص، حليب شوفان رغوي مع حب الهيل الأخضر، زنجبيل خفيف وجوزة الطيب."
        }
      }
    },
    {
      id: "sc-03",
      categoryId: "specialty_coffee",
      price: 48,
      available: true,
      image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "V60 Single Origin Pour-Over",
          description: "Slow manual drip brew from Sidamo high-altitude beans with floral jasmine notes, apricot sweetness, and clean citrus acidity."
        },
        fr: {
          name: "Extraction Douce V60 Pur Origine",
          description: "Filtration manuelle lente de grains d'altitude Sidamo, arômes floraux de jasmin, douceur d'abricot et finale citronnée pure."
        },
        ar: {
          name: "قهوة مقطرة V60 مختصة",
          description: "تحضير يدوي متقن لحبوب سيدامو الفاخرة بنوتات الياسمين والفاكهة الاستوائية مع حمضية متوازنة نقية."
        }
      }
    },
    {
      id: "sc-04",
      categoryId: "specialty_coffee",
      price: 50,
      available: true,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
      tags: ["Vegan"],
      translations: {
        en: {
          name: "Palmeraie Cold Brew Infusion",
          description: "24-hour slow cold steep coffee served over hand-cut ice with fresh organic mint leaves and candied lemon zest."
        },
        fr: {
          name: "Cold Brew Rafraîchissant Palmeraie",
          description: "Café infusé à froid pendant 24h, servi sur glace cristalline avec feuilles de menthe bio du jardin et zeste de citron confit."
        },
        ar: {
          name: "كولد برو النخيل المنعش",
          description: "قهوة مثلجة مستخلصة بالتقطير البارد لمدة 24 ساعة، تقدم مع ثلج نقي، أوراق نعناع طازجة وقشر ليمون معسل."
        }
      }
    },

    /* --- Fresh Juices & Desserts --- */
    {
      id: "jd-01",
      categoryId: "juices_desserts",
      price: 45,
      available: true,
      image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular", "Vegan"],
      translations: {
        en: {
          name: "Marrakech Sunset Citrus Elixir",
          description: "Freshly squeezed Taroudant blood oranges, pomegranate ruby juice, lime extract, and sprig of wild Atlas mint."
        },
        fr: {
          name: "Élixir Solaire de Marrakech",
          description: "Pressé minute d'oranges sanguines de Taroudant, pur jus de grenade rubis, trait de lime et menthe sauvage de l'Atlas."
        },
        ar: {
          name: "إكسير غروب مراكش الحمضي",
          description: "عصير برتقال تارودانت الطازج، رمان ياقوتي خالص، لمسة ليمون ونعناع أطلسي بري منعش."
        }
      }
    },
    {
      id: "jd-02",
      categoryId: "juices_desserts",
      price: 55,
      available: true,
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
      tags: ["Vegan"],
      translations: {
        en: {
          name: "Agadir Avocado & Almond Frappé",
          description: "Velvety blend of fresh ripe avocado, organic almond milk, High Atlas blossom honey, and toasted amlou swirl."
        },
        fr: {
          name: "Frappé Velouté Avocat-Amande d'Agadir",
          description: "Onctueux mélange d'avocat mûr, lait d'amande bio, miel pur de fleurs de montagne et filet d'amlou torréfié."
        },
        ar: {
          name: "فرابي الأفوكادو واللوز الملكي",
          description: "مزيج غني من الأفوكادو الطازج، حليب اللوز، عسل أزهار الجبال ولمسة أملو باللوز وزيت الأركان."
        }
      }
    },
    {
      id: "jd-03",
      categoryId: "juices_desserts",
      price: 65,
      available: true,
      image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Cornes de Gazelle Dorées & Ice Cream",
          description: "Tender handmade gazelle horns filled with almond paste and orange blossom, served with artisanal saffron-pistachio gelato."
        },
        fr: {
          name: "Cornes de Gazelle Dorées & Glace Artisanale",
          description: "Fines pâtisseries marocaines artisanales à la pâte d'amande parfumée à la fleur d'oranger, duo de glace artisanale safran-pistache."
        },
        ar: {
          name: "كعب غزال مذهب ومثلجات الزعفران",
          description: "حلوى كعب الغزال المغربي التقليدي المحشو بعقدة اللوز وماء الزهر، يقدم مع آيس كريم زعفران وفستق حلبي فاخر."
        }
      }
    },
    {
      id: "jd-04",
      categoryId: "juices_desserts",
      price: 60,
      available: true,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      tags: ["Popular"],
      translations: {
        en: {
          name: "Millefeuille Croustillant Fleur d'Oranger",
          description: "Caramelized inverted puff pastry, light orange blossom diplomat cream, crushed roasted pistachio praline, and gold leaf."
        },
        fr: {
          name: "Millefeuille Croustillant Fleur d'Oranger",
          description: "Pâte feuilletée inversée caramélisée, crème diplomate légère à la fleur d'oranger du verger, praliné pistache et feuille d'or."
        },
        ar: {
          name: "ميل فوي مقرمش بنكهة ماء الزهر",
          description: "رقائق ميل فوي مكرملة، كريمة دبلوماسية خفيفة بماء زهر الليمون، برالينيه فستق محمص ولمسة من ورق الذهب."
        }
      }
    }
  ],
  uiStrings: {
    en: {
      searchPlaceholder: "Search delicious dishes, coffees, drinks...",
      allCategories: "All Items",
      tableLabel: "Table",
      noTable: "Takeaway / Bar",
      orderNote: "Prices include service and taxes",
      tagPopular: "Popular",
      tagVegan: "Vegan",
      tagSpicy: "Spicy",
      available: "Available",
      unavailable: "Sold Out",
      noResultsTitle: "No dishes found",
      noResultsDesc: "Try adjusting your search terms or category filters.",
      menuHeaderTitle: "Artisanal Moroccan Gastronomy & Specialty Drinks",
      menuHeaderSubtitle: "Crafted with passion in the heart of Marrakech Medina",
      itemDetails: "Item Details",
      addToOrder: "Select Item",
      close: "Close"
    },
    fr: {
      searchPlaceholder: "Rechercher un plat, café, boisson...",
      allCategories: "Tout le Menu",
      tableLabel: "Table",
      noTable: "À Emporter / Comptoir",
      orderNote: "Prix nets, service et taxes compris",
      tagPopular: "Populaire",
      tagVegan: "Végane",
      tagSpicy: "Épicé",
      available: "Disponible",
      unavailable: "Épuisé",
      noResultsTitle: "Aucun plat trouvé",
      noResultsDesc: "Essayez de modifier votre recherche ou le filtre de catégorie.",
      menuHeaderTitle: "Gastronomie Marocaine d'Exception & Café de Terroir",
      menuHeaderSubtitle: "Confectionné avec passion au cœur de la Médina de Marrakech",
      itemDetails: "Détails du plat",
      addToOrder: "Choisir cet article",
      close: "Fermer"
    },
    ar: {
      searchPlaceholder: "ابحث عن طبق، قهوة، أو مشروب منعش...",
      allCategories: "كل القائمة",
      tableLabel: "طاولة",
      noTable: "طلبات خارجية / البار",
      orderNote: "الأسعار تشمل الخدمة والضرائب",
      tagPopular: "شائع",
      tagVegan: "نباتي",
      tagSpicy: "حار",
      available: "متوفر",
      unavailable: "غير متوفر",
      noResultsTitle: "لم يتم العثور على أطباق",
      noResultsDesc: "يرجى تجربة كلمات بحث أخرى أو تغيير تصنيف القائمة.",
      menuHeaderTitle: "فنون الطهي المغربي الأصيل والقهوة المختصة",
      menuHeaderSubtitle: "مُعد بكل حب وعناية في قلب المدينة العتيقة بمراكش",
      itemDetails: "تفاصيل الطبق",
      addToOrder: "اختيار هذا الطبق",
      close: "إغلاق"
    }
  }
};
