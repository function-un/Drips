
const products = [
  {
    id: 1,
    name: "Quality Luxury Tee",
    category: "T-Shirts",
    price: 18000,
    tag: "BESTSELLER",
    //image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    image: "images/shirt/topr.jpeg?auto=format&fit=crop&w=1100&q=85",
    
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        //"images/black-tee-front.jpg",
        //"images/black-tee-back.jpg",
        "images/shirt/topb.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        //"images/white-tee-front.jpg",
        "images/shirt/topw.jpeg",
        //"images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Red",
      hex: "#b30b0b",
      images: [
        //"images/beige-tee-front.jpg",
        "images/shirt/topr.jpeg",
        //"images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Plain Tee",
    category: "T-Shirts",
    price: 15000,
    tag: "HIGH QUALITY",
    image: "images/shirt/blackhighqualityplaintees.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/blackhighqualityplaintees.jpeg",
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/whitehighqualityplaintees.jpeg",
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Qualit Up & Down",
    category: "Up&down",
    price: 28000,
    tag: "LUXURY",
    image: "images/updown/bluequalityupdown.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/updown/blackqualityupdown.jpeg"
      ]
    },
    {
      name: "Blue",
      hex: "#2417d1",
      images: [
        "images/updown/bluequalityupdown.jpeg"
      ]
    },
    {
      name: "Yello",
      hex: "#e7c60a",
      images: [
        "images/updown/yellowqualityupdown.jpeg"
      ]
    },
    {
      name: "Brown",
      hex: "#6d331c",
      images: [
        "images/updown/brownqualityupdown.jpeg"
      ]
    },
    {
      name: "Green",
      hex: "#11d61b",
      images: [
        "images/updown/greenqualityupdown.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    name: "High Quality Long Sleeve",
    category: "T-Shirts",
    price: 26000,
    tag: "LUXURY",
    image: "images/shirt/greenvalolong.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Gray",
      hex: "#dbe0de13",
      images: [
        "images/shirt/greayvalolong.jpeg"
      ]
    },
    {
      name: "Blue",
      hex: "#200cce",
      images: [
        "images/shirt/bluevalolong.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#135c2b",
      images: [
        "images/shirt/greenvalolong.jpeg"
      ]
    },
    {
      name: "Brown",
      hex: "#68320e",
      images: [
        "images/shirt/brownvalolong.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 5,
    name: "Champions Tee",
    category: "T-Shirts",
    price: 18000,
    tag: "",
    image: "images/shirt/champw.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/champb.jpeg"
      ]
    },
    {
      name: "Yellow",
      hex: "#ebd40b",
      images: [
        "images/shirt/champy.jpeg"
      ]
    },
    {
      name: "Green",
      hex: "#15ec0d",
      images: [
        "images/shirt/champg.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/champw.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    name: "Everyday Hoodie",
    category: "Hoodies",
    price: 30000,
    tag: "QUALITY LUXURY",
    image: "images/hoodie/redmhoodie.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/hoodie/whitemhoodie.jpeg"
      ]
    },
    {
      name: "Red",
      hex: "#b30b0b",
      images: [
        "images/hoodie/redmhoodie.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 7,
    name: "Spider Man Fit Trousers",
    category: "Cargos",
    price: 26000,
    tag: "LUXURY",
    image: "images/cargo/bluespidershort.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/cargo/blackspidershort.jpeg"
      ]
    },
    {
      name: "Gray",
      hex: "#c7c5c5",
      images: [
        "images/cargo/grayspidershort.jpeg"
      ]
    },
    {
      name: "Blue",
      hex: "#2a1ed8",
      images: [
        "images/cargo/bluespidershort.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 8,
    name: "Track",
    category: "Cargos",
    price: 26000,
    tag: "LUXURY",
    image: "images/cargo/blacktrack.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/cargo/blacktrack.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 9,
    name: "Fit Short",
    category: "Short",
    price: 26000,
    tag: "LUXURY",
    image: "images/short/cartonshortnika.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/short/blackshortnika.jpeg"
      ]
    },
    {
      name: "Cartoon Color",
      hex: "#b3c289",
      images: [
        "images/short/cartonshortnika.jpeg"
      ]
    },
    {
      name: "Navy Green",
      hex: "#3b5043",
      images: [
        "images/short/navyshortnika.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 10,
    name: "Champions Tee",
    category: "T-Shirts",
    price: 18000,
    tag: "",
    image: "images/shirt/brazily.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/brazilw.jpeg"
      ]
    },
    {
      name: "Yellow",
      hex: "#ebd40b",
      images: [
        "images/shirt/brazily.jpeg"
      ]
    },
    {
      name: "Green",
      hex: "#15ec0d",
      images: [
        "images/shirt/champg.jpeg"
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/brazilb.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 11,
    name: "Stripe Shirt",
    category: "T-Shirts",
    price: 20000,
    tag: "HIGH QUALITY",
    image: "images/shirt/greenmadestripeshirt.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Maroon",
      hex: "#810006fb",
      images: [
        "images/shirt/brownmadestripeshirt.jpeg"
      ]
    },
    {
      name: "Brown",
      hex: "#aa3600",
      images: [
        "images/shirt/orangemadestripshirt.jpeg"
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/greenmadestripeshirt.jpeg"
      ]
    },
    {
      name: "Maroon",
      hex: "#dd1b2570",
      images: [
        "images/shirt/moneyhuntestripeshirt.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 12,
    name: "Track",
    category: "Cargos",
    price: 26000,
    tag: "LUXURY",
    image: "images/cargo/trackc.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Brown",
      hex: "#361717",
      images: [
        "images/cargo/trackb.jpeg"
      ]
    },
    {
      name: "Gray",
      hex: "#717449",
      images: [
        "images/cargo/trackc.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 13,
    name: "Plain Tee",
    category: "T-Shirts",
    price: 15000,
    tag: "HIGH QUALITY",
    image: "images/shirt/gatg.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/gatw.jpeg",
      ]
    },
    {
      name: "Yellow",
      hex: "#f8e808",
      images: [
        "images/shirt/gaty.jpeg",
      ]
    },
    {
      name: "Green",
      hex: "#079602",
      images: [
        "images/shirt/gatg.jpeg",
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/gatb.jpeg",
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 14,
    name: "Dissel Long",
    category: "T-Shirts",
    price: 22000,
    tag: "HIGH QUALITY",
    image: "images/shirt/dlong.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Green",
      hex: "#19e02a98",
      images: [
        "images/shirt/dlong.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/whitehighqualityplaintees.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 15,
    name: "Essential Oversized Tee",
    category: "T-Shirts",
    price: 18000,
    tag: "BESTSELLER",
    //image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    image: "images/shirt/white-tee-back.jpg?auto=format&fit=crop&w=1100&q=85",
    
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        //"images/black-tee-front.jpg",
        //"images/black-tee-back.jpg",
        "images/shirt/beige-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        //"images/white-tee-front.jpg",
        "images/shirt/black-tee-front.jpg",
        //"images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        //"images/beige-tee-front.jpg",
        "images/shirt/white-tee-back.jpg",
        //"images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 16,
    name: "Stripe Shirt",
    category: "T-Shirts",
    price: 20000,
    tag: "HIGH QUALITY",
    image: "images/shirt/blueshotshrit.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/blueshotshrit.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 17,
    name: "CHILL IN'IT",
    category: "T-Shirts",
    price: 22000,
    tag: "HIGH QUALITY",
    image: "images/shirt/chillg.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Green",
      hex: "#19e02a98",
      images: [
        "images/shirt/chillg.jpeg"
      ]
    },
    {
      name: "Red",
      hex: "#ac0606",
      images: [
        "images/shirt/chillr.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 18,
    name: "Cardigan",
    category: "Hoodies",
    price: 30000,
    tag: "QUALITY LUXURY",
    image: "images/hoodie/blueragswet.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Brown",
      hex: "#410e0e",
      images: [
        "images/hoodie/brownragswet.jpeg"
      ]
    },
    {
      name: "Blue",
      hex: "#0b16b3",
      images: [
        "images/hoodie/blueragswet.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 19,
    name: "Stripe Shirt",
    category: "T-Shirts",
    price: 20000,
    tag: "HIGH QUALITY",
    image: "images/shirt/shotshrit.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Maroon",
      hex: "#aedce470",
      images: [
        "images/shirt/shotshrit.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 20,
    name: "Qualit Up & Down",
    category: "Up&down",
    price: 28000,
    tag: "LUXURY",
    image: "images/updown/twob.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Milk",
      hex: "#cada93",
      images: [
        "images/updown/twom.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#ffffff",
      images: [
        "images/updown/twow.jpeg"
      ]
    },
    {
      name: "Yellow",
      hex: "#e7c60a",
      images: [
        "images/updown/twoc.jpeg"
      ]
    },
    {
      name: "Brown",
      hex: "#6d331c",
      images: [
        "images/updown/twob.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 21,
    name: "Qualit Up & Down",
    category: "Up&down",
    price: 28000,
    tag: "LUXURY",
    image: "images/updown/blueupanddownjeans.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Blue",
      hex: "#030699",
      images: [
        "images/updown/blueupanddownjeans.jpeg"
      ]
    },
    {
      name: "Mix Black",
      hex: "#000000",
      images: [
        "images/updown/mixblackupanddownjeans.jpeg"
      ]
    },
    {
      name: "Mix Blue",
      hex: "#030699",
      images: [
        "images/updown/mixblueupanddownjeans.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 22,
    name: "High Quality Long Sleeve",
    category: "T-Shirts",
    price: 26000,
    tag: "LUXURY",
    image: "images/shirt/yello13.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Black",
      hex: "#000000",
      images: [
        "images/shirt/black13.jpeg"
      ]
    },
    {
      name: "Blue",
      hex: "#200cce",
      images: [
        "images/shirt/blue13.jpeg"
      ]
    },
    {
      name: "White",
      hex: "#ffffff",
      images: [
        "images/shirt/white13.jpeg"
      ]
    },
    {
      name: "Yellow",
      hex: "#fccf05",
      images: [
        "images/shirt/yello13.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 23,
    name: "Fit Short",
    category: "Short",
    price: 26000,
    tag: "LUXURY",
    image: "images/short/bshortn.jpeg?auto=format&fit=crop&w=700&q=80",
    colors: [
    {
      name: "Green Color",
      hex: "#3b5c43",
      images: [
        "images/short/gshortn.jpeg"
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/short/bshortn.jpeg"
      ]
    },
    {
      name: "Cartoon Color",
      hex: "#b3c289",
      images: [
        "images/short/cshortn.jpeg"
      ]
    },
    {
      name: "Navy Green",
      hex: "#3b5043",
      images: [
        "images/short/nshortn.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 24,
    name: "Flower Design",
    category: "T-Shirts",
    price: 20000,
    tag: "HIGH QUALITY",
    image: "images/shirt/flowershirt.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#000000",
      images: [
        "images/shirt/flowershirt.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 25,
    name: "Cardigan",
    category: "Hoodies",
    price: 30000,
    tag: "QUALITY LUXURY",
    image: "images/hoodie/bangouluoswet.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Brown",
      hex: "#411c0e",
      images: [
        "images/hoodie/bangouluoswet.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 26,
    name: "Cullar Tee",
    category: "T-Shirts",
    price: 15000,
    tag: "HIGH QUALITY",
    image: "images/shirt/misb.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/misw.jpeg",
      ]
    },
    {
      name: "Sky Blue",
      hex: "#08f0f8",
      images: [
        "images/shirt/misb.jpeg",
      ]
    },
    {
      name: "Green",
      hex: "#079602",
      images: [
        "images/shirt/misg.jpeg",
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/misbk.jpeg",
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 27,
    name: "Plain Tee",
    category: "T-Shirts",
    price: 15000,
    tag: "HIGH QUALITY",
    image: "images/shirt/00w.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/00w.jpeg",
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/00b.jpeg",
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 28,
    name: "Round Neck",
    category: "T-Shirts",
    price: 15000,
    tag: "HIGH QUALITY",
    image: "images/shirt/grayrepresent.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/shirt/whiterepresent.jpeg",
      ]
    },
    {
      name: "Milk",
      hex: "#b3b876",
      images: [
        "images/shirt/milkrepresent.jpeg",
      ]
    },
    {
      name: "Gray",
      hex: "#747f80",
      images: [
        "images/shirt/grayrepresent.jpeg",
      ]
    },
    {
      name: "Carton Color",
      hex: "#b3b876",
      images: [
        "images/shirt/cartonrepresent.jpeg",
      ]
    },
    {
      name: "Brown",
      hex: "#632010",
      images: [
        "images/shirt/brownrepresent.jpeg",
      ]
    },
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/shirt/blackrepresent.jpeg",
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  }
  ,
  {
    id: 29,
    name: "Stripe Cardigan",
    category: "Hoodies",
    price: 30000,
    tag: "QUALITY LUXURY",
    image: "images/hoodie/stripeswet.jpeg?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "White & Black",
      hex: "#ffffff",
      images: [
        "images/hoodie/stripeswet.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 30,
    name: "Stripe Shirt",
    category: "T-Shirts",
    price: 20000,
    tag: "HIGH QUALITY",
    image: "images/shirt/07jean.jpeg?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Maroon",
      hex: "#aedce470",
      images: [
        "images/shirt/07jean.jpeg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

if (typeof module !== "undefined") {
  module.exports = products;
}