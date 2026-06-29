let foydalanuvchilarBazasi = {};
for (let i = 1; i <= 10; i++) {
    
    let ism = prompt(`${i}-ismini kiriting:`);
    let yosh = prompt(`${i}- yoshini kiriting:`);

    foydalanuvchilarBazasi[i] = {
        id: i,
        ism: ism,
        yosh: yosh
    };

   
    console.log(`foydalanuvchi ${i}, ismi ${ism}, yoshi ${yosh}`);
}


console.log("To'liq foydalanuvchilar bazasi:", foydalanuvchilarBazasi);