const products = [
    {
        id: 1,
        brand: "Nike",
        name: "Nike Air Max Dn8",
        price: 120,
        image: "/images/nike/AIR-MAX-DN8.avif"
    },
   
        {
        id: 2,
        brand: "Nike",
        name: "Nike AIR MAX TL-2.5",
        price: 120,
        image: "/images/nike/AIR-MAX-TL-2.5 (1).avif"
    },
        {
        id: 3,
        brand: "Nike",
        name: "Nike AIR MAX TL 2.5 ",
        price: 120,
        image: "/images/nike/AIR-MAX-TL-2.5 (2).avif"
    },
        {
        id: 4,
        brand: "Nike",
        name: "Nike AIR MAX TL 2.5",
        price: 120,
        image: "/images/nike/AIR-MAX-TL-2.5.avif"
    },
        {
        id: 5,
        brand: "Nike",
        name: "Nike NIKE AIR MAX PLUS",
        price: 120,
        image: "/images/nike/NIKE-AIR-MAX-PLUS.avif"
    },
        {
        id: 6,
        brand: "Nike",
        name: "Nike DUNK LOW RETRO PRM",
        price: 120,
        image: "/images/nike/NIKE-DUNK-LOW-RETRO-PRM.avif"
    },
        {
        id: 7,
        brand: "Nike",
        name: "Nike FIELD GENERAL",
        price: 120,
        image: "/images/nike/NIKE-FIELD-GENERAL.avif"
    },
        {
        id: 8,
        brand: "Nike",
        name: "Nike P 6000 SE",
        price: 120,
        image: "/images/nike/NIKE-P-6000-SE.avif"
    },
        {
        id: 9,
        brand: "Nike",
        name: "Nike Shox Tl Print",
        price: 120,
        image: "/images/nike/NIKE-SHOX-TL-PRINT.avif"
    },
    {
        id: 10,
        brand: "Adidas",
        name: "Amalgo M Grey JJ6466 01 00 standard",
        price: 120,
        image: "/images/adidas/Amalgo_M_Grey_JJ6466_01_00_standard.avif"
    },
    {
        id: 11,
        brand: "Adidas",
        name: "Base Switch M White JK0970 01 00 standard",
        price: 120,
        image: "/images/adidas/Base_Switch_M_White_JK0970_01_00_standard.avif"
    },
    {
        id: 12,
        brand: "Adidas",
        name: "City RNR Shoes Black JI0836 01 00 standard",
        price: 120,
        image: "/images/adidas/City_RNR_Shoes_Black_JI0836_01_00_standard.avif"
    },
    {
        id: 13,
        brand: "Adidas",
        name: "City RNR Shoes Green JH9647 01 00 standard",
        price: 120,
        image: "/images/adidas/City_RNR_Shoes_Green_JH9647_01_00_standard.avif"
    },
    {
        id: 14,
        brand: "Adidas",
        name: "Cloudfoam Move Lounger Shoes Blue ID6511 01 00 standard",
        price: 120,
        image: "/images/adidas/Cloudfoam_Move_Lounger_Shoes_Blue_ID6511_01_00_standard.avif"
    },
    {
        id: 15,
        brand: "Adidas",
        name: "Galaxy 6 Shoes Blue IE8137 01 standard",
        price: 120,
        image: "/images/adidas/Galaxy_6_Shoes_Blue_IE8137_01_standard.avif"
    },
    {
        id: 16,
        brand: "Adidas",
        name: "Runfalcon 3.0 Shoes Black HP7556 01 standard",
        price: 120,
        image: "/images/adidas/Runfalcon_3.0_Shoes_Black_HP7556_01_standard.avif"
    },
    {
        id: 17,
        brand: "Adidas",
        name: "Smphny Blue JK2122 01 00 standard",
        price: 120,
        image: "/images/adidas/Smphny_Blue_JK2122_01_00_standard.avif"
    },
    {
        id: 18,
        brand: "Adidas",
        name: "STEP N PACE SHOES Grey IQ9156 01 standard",
        price: 120,
        image: "/images/adidas/STEP_N_PACE_SHOES_Grey_IQ9156_01_standard.avif"
    },
    {
        id: 19,
        brand: "Puma",
        name: "Majesty-Leather-Sneakers",
        price: 120,
        image: "/images/puma/Majesty-Leather-Sneakers.avif"
    },
    {
        id: 20,
        brand: "Puma",
        name: "Ascenso-Sneakers ",
        price: 120,
        image: "/images/puma/Ascenso-Sneakers (1).avif"
    },
    {
        id: 21,
        brand: "Puma",
        name: "STEP N PACE SHOES Grey IQ9156 01 standard",
        price: 120,
        image: "/images/puma/Ascenso-Sneakers (2).avif"
    },
    {
        id: 22,
        brand: "Puma",
        name: "Ascenso-Sneakers",
        price: 120,
        image: "/images/puma/Ascenso-Sneakers (3).avif"
    },
    {
        id: 23,
        brand: "Puma",
        name: "Ascenso-Sneakers",
        price: 120,
        image: "/images/puma/Ascenso-Sneakers.avif"
    },
    {
        id: 24,
        brand: "Puma",
        name: "STEP N PACE SHOES Grey IQ9156 01 standard",
        price: 120,
        image: "/images/puma/FUEGO-Profoam-Men’s-Responsive-Cushioned-Running-Shoes (1).avif"
    },
    {
        id: 25,
        brand: "Puma",
        name: "FUEGO-Profoam-Men’s-Responsive-Cushioned-Running-Shoes",
        price: 120,
        image: "/images/puma/FUEGO-Profoam-Men’s-Responsive-Cushioned-Running-Shoes.avif"
    },
    {
        id: 26,
        brand: "Puma",
        name: "X-Ray-2-Square-Superior-Comfort-Sneakers",
        price: 120,
        image: "/images/puma/X-Ray-2-Square-Superior-Comfort-Sneakers (1).avif"
    },
    {
        id: 27,
        brand: "Puma",
        name: "X-Ray-2-Square-Superior-Comfort-Sneakers",
        price: 120,
        image: "/images/puma/X-Ray-2-Square-Superior-Comfort-Sneakers.avif"
    },
    {
        id: 28,
        brand: "Reebok",
        name: "Anuekk AA BB 4000",
        price: 120,
        image: "/images/reebok/Anuekk AA BB 4000.webp"
    },
    {
        id: 29,
        brand: "Reebok",
        name: "Anuel AA ERS Worls Shoes",
        price: 120,
        image: "/images/reebok/Anuel AA ERS Worls Shoes.webp"
    },
    {
        id: 30,
        brand: "Reebok",
        name: "Club C Golf Shoes",
        price: 120,
        image: "/images/reebok/Club C Golf Shoes.webp"
    },
    {
        id: 31,
        brand: "Reebok",
        name: "Engine a basketball Shoe",
        price: 120,
        image: "/images/reebok/Engine a basketball Shoe.webp"
    },
    {
        id: 32,
        brand: "Reebok",
        name: "FloatZig 1 Running shoes",
        price: 120,
        image: "/images/reebok/FloatZig 1 Running shoes.webp"
    },
    {
        id: 33,
        brand: "Reebok",
        name: "FloatZig 2 Running Shoes",
        price: 120,
        image: "/images/reebok/FloatZig 2 Running Shoes.webp"
    },
    {
        id: 34,
        brand: "Reebok",
        name: "FloatZig Black Running Shoes",
        price: 120,
        image: "/images/reebok/FloatZig Black Running Shoes.webp"
    },
    {
        id: 35,
        brand: "Reebok",
        name: "FloatZig white Running Shoes",
        price: 120,
        image: "/images/reebok/FloatZig white Running Shoes.webp"
    },
    {
        id: 36,
        brand: "Reebok",
        name: "Mens Classic Nylon Shoes",
        price: 120,
        image: "/images/reebok/Mens Classic Nylon Shoes.webp"
    },
    {
        id: 37,
        brand: "Skechers",
        name: "Virtus Twilight",
        price: 120,
        image: "/images/skechers/Virtus Twilight.jpg"
    },
    {
        id: 38,
        brand: "Skechers",
        name: "Skechers Slip",
        price: 120,
        image: "/images/skechers/Skechers Slip.jpg"
    },
    {
        id: 39,
        brand: "Skechers",
        name: "Skechers Slip Black",
        price: 120,
        image: "/images/skechers/Skechers Slip Black.jpg"
    },
    {
        id: 40,
        brand: "Skechers",
        name: "Skechers Slip Black",
        price: 120,
        image: "/images/skechers/Skechers Slip Black.jpg"
    },
    {
        id: 41,
        brand: "Skechers",
        name: "Max Protect Sport",
        price: 120,
        image: "/images/skechers/Max Protect Sport.jpg"
    },
    {
        id: 42,
        brand: "Skechers",
        name: "DLUX Walker 3.0",
        price: 120,
        image: "/images/skechers/DLUX Walker 3.0.webp"
    },
    {
        id: 43,
        brand: "Skechers",
        name: "DLUX Walker 2.0",
        price: 120,
        image: "/images/skechers/DLUX Walker 2.0.webp"
    },
    {
        id: 44,
        brand: "Skechers",
        name: "Bobs Squad Chaos",
        price: 120,
        image: "/images/skechers/Bobs Squad Chaos.jpeg"
    },
    {
        id: 45,
        brand: "Skechers",
        name: "Arch Fit",
        price: 120,
        image: "/images/skechers/Arch Fit.jpg"
    },
    {
        id: 46,
        brand: "RedTape",
        name: "Mens ETPU Lifestyle",
        price: 120,
        image: "/images/redtape/Mens ETPU Lifestyle.webp"
    },
    {
        id: 48,
        brand: "RedTape",
        name: "Men Casual Shoes",
        price: 120,
        image: "/images/redtape/Men Casual Shoes.webp"
    },
    {
        id: 49,
        brand: "RedTape",
        name: "Lifestyle Sneaker Shoes",
        price: 120,
        image: "/images/redtape/Lifestyle Sneaker Shoes.webp"
    },
    {
        id: 50,
        brand: "RedTape",
        name: "Lifestyle Sneaker Shoes b-w",
        price: 120,
        image: "/images/redtape/Lifestyle Sneaker Shoes b-w.webp"
    },
    {
        id: 50,
        brand: "RedTape",
        name: "LifeStyle Casual Shoes",
        price: 120,
        image: "/images/redtape/LifeStyle Casual Shoes.webp"
    },
    {
        id: 51,
        brand: "RedTape",
        name: "ETPU Lifestyle Sneakers",
        price: 120,
        image: "/images/redtape/ETPU Lifestyle Sneakers.webp"
    },
    {
        id: 51,
        brand: "RedTape",
        name: "Casual Sneakers Shoe",
        price: 120,
        image: "/images/redtape/Casual Sneakers Shoe.webp"
    },
    {
        id: 52,
        brand: "RedTape",
        name: "Casual Sneakers Shoe b-w",
        price: 120,
        image: "/images/redtape/Casual Sneakers Shoe b-w.webp"
    },
    {
        id: 52,
        brand: "RedTape",
        name: "Athleisure Shoe",
        price: 120,
        image: "/images/redtape/Athleisure Shoe.webp"
    },



];

export default products;