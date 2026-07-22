export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "alitas-y-bolipollos",
    nombre: "Alitas y bolipollos",
    items: [
      {
        nombre: "Bolipollos - 6 unidades",
        descripcion: "Seis piezas de bolipollo disponibles en sabores clásicos, crispy, BBQ, picantes, bravas, maracuyá, fresa, al limón, honey mustard, búfalo o acevichadas.",
        precio: "S/.23.00",
        imagen: ""
      },
      {
        nombre: "Bolipollos - 12 unidades",
        descripcion: "Doce piezas de bolipollo disponibles en sabores clásicos, crispy, BBQ, picantes, bravas, maracuyá, fresa, al limón, honey mustard, búfalo o acevichadas.",
        precio: "S/.42.00",
        imagen: ""
      },
      {
        nombre: "Alitas - 6 unidades",
        descripcion: "Seis alitas disponibles en sabores clásicos, crispy, BBQ, picantes, bravas, maracuyá, fresa, al limón, honey mustard, búfalo o acevichadas.",
        precio: "S/.23.00",
        imagen: ""
      },
      {
        nombre: "Alitas - 12 unidades",
        descripcion: "Doce alitas disponibles en sabores clásicos, crispy, BBQ, picantes, bravas, maracuyá, fresa, al limón, honey mustard, búfalo o acevichadas.",
        precio: "S/.42.00",
        imagen: ""
      }
    ]
  },
  {
    id: "lo-nuevo",
    nombre: "Lo nuevo",
    items: [
      {
        nombre: "Boliquesos",
        descripcion: "Bolipollos rellenos de queso, acompañados de papas fritas o papas nativas y ensalada.",
        precio: "S/.28.00",
        imagen: ""
      },
      {
        nombre: "Chicken Fingers",
        descripcion: "Dedos de pollo crispy acompañados de papas fritas o papas nativas y ensalada.",
        precio: "S/.28.00",
        imagen: ""
      },
      {
        nombre: "Bolichicken",
        descripcion: "Pan de hamburguesa con cuatro bolipollos, acompañado de papas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Bolicheese",
        descripcion: "Pan de hamburguesa con cuatro bolipollos y queso, acompañado de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      }
    ]
  },
  {
    id: "hamburguesas-de-carne",
    nombre: "Hamburguesas de carne",
    items: [
      {
        nombre: "Mr. Burger",
        descripcion: "Hamburguesa de carne artesanal acompañada de papas y ensalada.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Royal",
        descripcion: "Carne artesanal con huevo, acompañada de papas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Cheese",
        descripcion: "Carne artesanal con queso, acompañada de papas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Royal Cheese",
        descripcion: "Carne artesanal con huevo y queso, acompañada de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Tocinator",
        descripcion: "Carne artesanal con tocino, acompañada de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "A lo pobre",
        descripcion: "Carne artesanal con huevo y plátano, acompañada de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Choriburger",
        descripcion: "Carne con chorizo, acompañada de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Hawaiana",
        descripcion: "Carne artesanal con piña, queso y jamón, acompañada de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "La Gringa",
        descripcion: "Carne artesanal con jamón, salsa BBQ y queso, acompañada de papas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Champiburger",
        descripcion: "Carne artesanal con champiñones y queso, acompañada de papas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Mexicana",
        descripcion: "Carne artesanal con nachos, queso y tocino, acompañada de papas y ensalada.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Matahambre",
        descripcion: "Carne artesanal con tortilla de embutidos, acompañada de papas y ensalada.",
        precio: "S/.19.00",
        imagen: ""
      },
      {
        nombre: "Terminator",
        descripcion: "Carne artesanal con tortilla de embutidos y chorizo, acompañada de papas y ensalada.",
        precio: "S/.20.00",
        imagen: ""
      }
    ]
  },
  {
    id: "arma-tu-hamburguesa",
    nombre: "Arma tu hamburguesa",
    items: [
      {
        nombre: "Hamburguesa Mr. Burger",
        descripcion: "Hamburguesa base de carne artesanal para personalizar con los agregados disponibles.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa de filete de pollo",
        descripcion: "Hamburguesa base con filete de pollo para personalizar con los agregados disponibles.",
        precio: "S/.13.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa de pollo desmenuzado",
        descripcion: "Hamburguesa base con pollo desmenuzado para personalizar con los agregados disponibles.",
        precio: "S/.13.00",
        imagen: ""
      }
    ]
  },
  {
    id: "agregados",
    nombre: "Agregados",
    items: [
      {
        nombre: "Jamón",
        descripcion: "Porción adicional de jamón para hamburguesas u otras preparaciones.",
        precio: "S/.2.00",
        imagen: ""
      },
      {
        nombre: "Plátano",
        descripcion: "Porción adicional de plátano.",
        precio: "S/.2.00",
        imagen: ""
      },
      {
        nombre: "Piña",
        descripcion: "Porción adicional de piña.",
        precio: "S/.2.00",
        imagen: ""
      },
      {
        nombre: "Champiñón",
        descripcion: "Porción adicional de champiñones.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Salchicha huachana",
        descripcion: "Porción adicional de salchicha huachana.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Extra carne de hamburguesa",
        descripcion: "Porción adicional de carne para hamburguesa.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Extra filete de pollo",
        descripcion: "Porción adicional de filete de pollo.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Extra pollo desmenuzado",
        descripcion: "Porción adicional de pollo desmenuzado.",
        precio: "S/.6.00",
        imagen: ""
      }
    ]
  },
  {
    id: "filetes-de-pollo-y-desmenuzados",
    nombre: "Filetes de pollo y desmenuzados",
    items: [
      {
        nombre: "Filete clásico",
        descripcion: "Filete de pollo acompañado de papas y ensalada.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Filete Royal",
        descripcion: "Filete de pollo con huevo, acompañado de papas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Filete Cheese",
        descripcion: "Filete de pollo con queso, acompañado de papas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Filete Royal Cheese",
        descripcion: "Filete de pollo con huevo y queso, acompañado de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Filete hawaiano",
        descripcion: "Filete de pollo con piña, queso y jamón, acompañado de papas y ensalada.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Pollo a la rusa",
        descripcion: "Pollo desmenuzado con huevo revuelto, acompañado de papas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      }
    ]
  },
  {
    id: "choripan",
    nombre: "Choripán",
    items: [
      {
        nombre: "Achorí",
        descripcion: "Chorizo parrillero o artesanal acompañado de papas y ensalada.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Chori Royal",
        descripcion: "Chorizo parrillero o artesanal con huevo, acompañado de papas y ensalada.",
        precio: "S/.11.00",
        imagen: ""
      },
      {
        nombre: "Chori Cheese",
        descripcion: "Chorizo parrillero o artesanal con queso, acompañado de papas y ensalada.",
        precio: "S/.12.00",
        imagen: ""
      }
    ]
  },
  {
    id: "salchi-clasicas",
    nombre: "Salchi clásicas",
    items: [
      {
        nombre: "Salchi hot dog clásico",
        descripcion: "Hot dog rojo acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Salchi hot dog gastronómico",
        descripcion: "Hot dog de pollo y cerdo con orégano, acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Salchi hot dog de pollo",
        descripcion: "Hot dog de pollo acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Salchi morcilla",
        descripcion: "Morcilla acompañada de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Salchi Frankfurter",
        descripcion: "Salchicha ahumada acompañada de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Salchi chorizo parrillero",
        descripcion: "Chorizo parrillero acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Salchi chorizo picante",
        descripcion: "Chorizo picante acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Salchi chorizo finas hierbas",
        descripcion: "Salchicha aromatizada con hierbas, acompañada de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Salchi blanca",
        descripcion: "Salchicha blanca aromatizada con hierbas, acompañada de papas fritas o papas nativas y ensalada.",
        precio: "S/.17.00",
        imagen: ""
      }
    ]
  },
  {
    id: "salchi-premium",
    nombre: "Salchi premium",
    items: [
      {
        nombre: "Salchi chorizo picante premium",
        descripcion: "Chorizo picante Casa Europa acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Salchi chorizo campestre",
        descripcion: "Chorizo con sabor ahumado y notas intensas de rocoto y páprika, acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Salchi Kids",
        descripcion: "Pack de chorizos cocktail acompañado de papas fritas o papas nativas y ensalada.",
        precio: "S/.20.00",
        imagen: ""
      }
    ]
  },
  {
    id: "salchi-especiales",
    nombre: "Salchi especiales",
    items: [
      {
        nombre: "Salchi Mr. Papas",
        descripcion: "Cuatro bolipollos, chorizo parrillero, hot dog clásico y hot dog de pollo, acompañados de papas y ensalada.",
        precio: "S/.32.00",
        imagen: ""
      },
      {
        nombre: "Salchi lomo saltado",
        descripcion: "Pollo o carne, chorizo parrillero, hot dog gastronómico y plátano frito, acompañados de papas y ensalada.",
        precio: "S/.35.00",
        imagen: ""
      },
      {
        nombre: "Salchi peruanita",
        descripcion: "Chorizo parrillero, salchicha blanca y chorizo picante, acompañados de papas y ensalada.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Salchi boliembutidos",
        descripcion: "Cuatro bolipollos con queso, tocino y jamón, acompañados de papas y ensalada.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Salchi Cheese",
        descripcion: "Cuatro bolipollos, chorizo parrillero, queso y jamón, acompañados de papas y ensalada.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Champipapa",
        descripcion: "Champiñones, bolipollos, hot dog clásico y queso derretido, acompañados de papas y ensalada.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Salchi huachana",
        descripcion: "Salchicha huachana revuelta con huevo, acompañada de papas y ensalada.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Salchi a lo pobre",
        descripcion: "Chorizo parrillero, hot dog de pollo, plátano y huevo frito, acompañados de papas y ensalada.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Salchi revuelta",
        descripcion: "Hot dog clásico, salchicha Frankfurter y huevo revuelto, acompañados de papas y ensalada.",
        precio: "S/.23.00",
        imagen: ""
      }
    ]
  },
  {
    id: "chaufas",
    nombre: "Chaufas",
    items: [
      {
        nombre: "Chaufa de pollo",
        descripcion: "Arroz chaufa preparado con pollo.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Chaufa mixto",
        descripcion: "Arroz chaufa preparado con pollo y carne o chorizo.",
        precio: "S/.20.00",
        imagen: ""
      },
      {
        nombre: "Chaufa a lo pobre",
        descripcion: "Arroz chaufa de pollo con chorizo, huevo frito y plátano frito.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Chaufa cilindrero",
        descripcion: "Arroz chaufa acompañado de chancho o pollo al cilindro.",
        precio: "S/.30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "saltados",
    nombre: "Saltados",
    items: [
      {
        nombre: "Lomito saltado",
        descripcion: "Carne de res o pollo acompañada de arroz y papas fritas.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Lomo saltado a lo pobre",
        descripcion: "Carne de res o pollo con huevo, plátano, arroz y papas fritas.",
        precio: "S/.32.00",
        imagen: ""
      },
      {
        nombre: "Tallarín saltado",
        descripcion: "Tallarines salteados disponibles con carne de res o pollo.",
        precio: "S/.27.00",
        imagen: ""
      },
      {
        nombre: "Tallarín mixto",
        descripcion: "Tallarines salteados con carne de res o pollo y champiñones.",
        precio: "S/.32.00",
        imagen: ""
      }
    ]
  },
  {
    id: "ensaladas",
    nombre: "Ensaladas",
    items: [
      {
        nombre: "Veggie",
        descripcion: "Ensalada de lechuga, tomate, pepinillo, palta y salsa de la casa.",
        precio: "S/.12.00",
        imagen: ""
      },
      {
        nombre: "Especial",
        descripcion: "Ensalada de champiñones, queso, lechuga, tomate, repollo, pepinillo, palta y salsa de la casa.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Mr. Papas",
        descripcion: "Ensalada con filete de pollo, champiñones, queso, lechuga, tomate, repollo, pepinillo, palta y salsa de la casa.",
        precio: "S/.20.00",
        imagen: ""
      }
    ]
  },
  {
    id: "refrescos",
    nombre: "Refrescos",
    items: [
      {
        nombre: "Limonada - Vaso",
        descripcion: "Vaso de limonada clásica.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Limonada - Litro",
        descripcion: "Jarra de un litro de limonada clásica.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Limonada Red - Vaso",
        descripcion: "Vaso de limonada Red.",
        precio: "S/.7.00",
        imagen: ""
      },
      {
        nombre: "Limonada Red - Litro",
        descripcion: "Jarra de un litro de limonada Red.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Limonada saborizada - Vaso",
        descripcion: "Vaso de limonada disponible en sabores fresa, mora, menta o sandía.",
        precio: "S/.7.00",
        imagen: ""
      },
      {
        nombre: "Limonada saborizada - Litro",
        descripcion: "Jarra de un litro de limonada disponible en sabores fresa, mora, menta o sandía.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Maracuyá - Vaso",
        descripcion: "Vaso de refresco de maracuyá.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Maracuyá - Litro",
        descripcion: "Jarra de un litro de refresco de maracuyá.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Maracuyá Red - Vaso",
        descripcion: "Vaso de refresco de maracuyá Red.",
        precio: "S/.7.00",
        imagen: ""
      },
      {
        nombre: "Maracuyá Red - Litro",
        descripcion: "Jarra de un litro de refresco de maracuyá Red.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Chicha morada - Vaso",
        descripcion: "Vaso de chicha morada.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Chicha morada - Litro",
        descripcion: "Jarra de un litro de chicha morada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Cebada - Vaso",
        descripcion: "Vaso de refresco de cebada.",
        precio: "S/.6.00",
        imagen: ""
      },
      {
        nombre: "Cebada - Litro",
        descripcion: "Jarra de un litro de refresco de cebada.",
        precio: "S/.14.00",
        imagen: ""
      },
      {
        nombre: "Emoliente - Vaso",
        descripcion: "Vaso de emoliente.",
        precio: "S/.7.00",
        imagen: ""
      },
      {
        nombre: "Emoliente - Litro",
        descripcion: "Jarra de un litro de emoliente.",
        precio: "S/.16.00",
        imagen: ""
      },
      {
        nombre: "Limonada o maracuyá frozen - Vaso",
        descripcion: "Vaso de bebida frozen disponible en limonada o maracuyá.",
        precio: "S/.7.00",
        imagen: ""
      },
      {
        nombre: "Limonada o maracuyá frozen - Litro",
        descripcion: "Jarra de un litro de bebida frozen disponible en limonada o maracuyá.",
        precio: "S/.17.00",
        imagen: ""
      }
    ]
  },
  {
    id: "gaseosas",
    nombre: "Gaseosas",
    items: [
      {
        nombre: "Agua mineral 500 ml",
        descripcion: "Botella de agua mineral de 500 mililitros.",
        precio: "S/.3.50",
        imagen: ""
      },
      {
        nombre: "Gaseosa 500 ml",
        descripcion: "Botella personal de gaseosa de 500 mililitros.",
        precio: "S/.5.00",
        imagen: ""
      },
      {
        nombre: "Gaseosa 1 litro",
        descripcion: "Botella de gaseosa de un litro.",
        precio: "S/.10.00",
        imagen: ""
      }
    ]
  },
  {
    id: "infusiones",
    nombre: "Infusiones",
    items: [
      {
        nombre: "Infusiones",
        descripcion: "Infusión caliente disponible en té, anís o manzanilla.",
        precio: "S/.3.00",
        imagen: ""
      },
      {
        nombre: "Café pasado",
        descripcion: "Taza de café pasado.",
        precio: "S/.5.00",
        imagen: ""
      }
    ]
  },
  {
    id: "cocteles",
    nombre: "Cócteles",
    items: [
      {
        nombre: "Chilcano - Copa",
        descripcion: "Chilcano disponible en sabores arándano, clásico, fresa, mango, maracuyá, naranja o tuna.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Chilcano - Jarra",
        descripcion: "Jarra de chilcano disponible en sabores arándano, clásico, fresa, mango, maracuyá, naranja o tuna.",
        precio: "S/.40.00",
        imagen: ""
      },
      {
        nombre: "Mojito - Copa",
        descripcion: "Mojito disponible en sabores arándano, clásico, fresa, mango, maracuyá, naranja o tuna.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Mojito - Jarra",
        descripcion: "Jarra de mojito disponible en sabores arándano, clásico, fresa, mango, maracuyá, naranja o tuna.",
        precio: "S/.40.00",
        imagen: ""
      },
      {
        nombre: "Cuba Libre",
        descripcion: "Cóctel clásico preparado con ron y gaseosa.",
        precio: "S/.15.00",
        imagen: ""
      },
      {
        nombre: "Pisco Sour",
        descripcion: "Cóctel clásico peruano preparado a base de pisco.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Maracuyá Sour",
        descripcion: "Cóctel sour preparado con maracuyá.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Algarrobina",
        descripcion: "Cóctel cremoso preparado con algarrobina.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Piña Colada",
        descripcion: "Cóctel tropical preparado con piña.",
        precio: "S/.17.00",
        imagen: ""
      },
      {
        nombre: "Daiquiri de durazno",
        descripcion: "Cóctel daiquiri sabor durazno.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Daiquiri de limón",
        descripcion: "Cóctel daiquiri sabor limón.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Laguna Azul",
        descripcion: "Cóctel azul de la casa; la carta no detalla sus ingredientes.",
        precio: "S/.18.00",
        imagen: ""
      },
      {
        nombre: "Machu Picchu",
        descripcion: "Cóctel de colores inspirado en el tradicional Machu Picchu.",
        precio: "S/.22.00",
        imagen: ""
      },
      {
        nombre: "Baileys Colado",
        descripcion: "Cóctel cremoso preparado con Baileys; la carta no detalla los demás ingredientes.",
        precio: "S/.22.00",
        imagen: ""
      },
      {
        nombre: "Amor en llamas",
        descripcion: "Cóctel especial de la casa; la carta no detalla sus ingredientes.",
        precio: "S/.25.00",
        imagen: ""
      },
      {
        nombre: "Mojito con Jäger",
        descripcion: "Mojito preparado con Jägermeister.",
        precio: "S/.25.00",
        imagen: ""
      }
    ]
  },
  {
    id: "cervezas",
    nombre: "Cervezas",
    items: [
      {
        nombre: "Cerveza 310 ml",
        descripcion: "Cerveza de 310 mililitros disponible en Pilsen, Cristal o Cusqueña.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Corona o Stella Artois 355 ml",
        descripcion: "Botella de cerveza Corona o Stella Artois de 355 mililitros.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Corona de colores",
        descripcion: "Bebida preparada con tequila, jugo de naranja, limón y jarabe del sabor de preferencia.",
        precio: "S/.15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "postres",
    nombre: "Postres",
    items: [
      {
        nombre: "Torta tres leches",
        descripcion: "Porción de torta tres leches.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Torta de chocolate",
        descripcion: "Porción de torta de chocolate.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Cheesecake",
        descripcion: "Porción de cheesecake disponible en sabores fresa, maracuyá u Oreo.",
        precio: "S/.10.00",
        imagen: ""
      },
      {
        nombre: "Mil y una gelatina",
        descripcion: "Postre de gelatina de la casa.",
        precio: "S/.10.00",
        imagen: ""
      }
    ]
  }
];
