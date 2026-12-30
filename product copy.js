
const products = [
  {
    id: 1,
    name: "Essential Oversized Tee",
    category: "T-Shirts",
    price: 18000,
    tag: "BESTSELLER",
    //image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    image: "images/white-tee-back.jpg?auto=format&fit=crop&w=1100&q=85",
    
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        //"images/black-tee-front.jpg",
        //"images/black-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        //"images/white-tee-front.jpg",
        "images/black-tee-front.jpg",
        //"images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        //"images/beige-tee-front.jpg",
        "images/white-tee-back.jpg",
        //"images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Heavyweight Hoodie",
    category: "Hoodies",
    price: 35000,
    tag: "NEW DROP",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Utility Cargo Pants",
    category: "Cargos",
    price: 28000,
    tag: "STREET PICK",
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    name: "Washed Denim Jeans",
    category: "Jeans",
    price: 32000,
    tag: "",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 5,
    name: "Classic Black Tee",
    category: "T-Shirts",
    price: 15000,
    tag: "",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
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
    tag: "",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=700&q=80",

    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 7,
    name: "Relaxed Fit Trousers",
    category: "Cargos",
    price: 26000,
    tag: "",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 8,
    name: "Street Denim",
    category: "Jeans",
    price: 30000,
    tag: "DAILY ESSENTIAL",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
  
    colors: [
    {
      name: "Black",
      hex: "#171717",
      images: [
        "images/black-tee-front.jpg",
        "images/black-tee-back.jpg",
        "images/black-tee-detail.jpg"
      ]
    },
    {
      name: "White",
      hex: "#f5f5f5",
      images: [
        "images/white-tee-front.jpg",
        "images/white-tee-back.jpg",
        "images/white-tee-detail.jpg"
      ]
    },
    {
      name: "Beige",
      hex: "#c8b18b",
      images: [
        "images/beige-tee-front.jpg",
        "images/beige-tee-back.jpg",
        "images/beige-tee-detail.jpg"
      ]
    }
  ],

  sizes: ["S", "M", "L", "XL", "XXL"]
  }
];