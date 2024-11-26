(async () => {
    const db = require("./db");

    const usuarios = await db.selectUsers();
    console.log(usuarios);

    let name = 'Julia'
    let email = 'julia@gmail.com'
    let senha = '1234'
    await db.registerUsers(name, email, senha)

    const usu = await db.selectUsers();
    console.log(usu);
})();