 
async function connect(){
    if(global.connection && global.connection.state !== 'disconnected')
        return global.connection;
 
    const mysql = require("mysql2/promise");
    const connection = await mysql.createConnection("");
    global.connection = connection;
    return connection;
}

async function selectUsers(){
    const conn = await connect();
    const [rows] = await conn.query('SELECT * FROM usuarios;');
    return rows;
}

async function registerUsers(fullName, email, password){
    const conn = await connect();
    await conn.query('INSERT INTO usuarios(nome, usuario, senha) VALUES (?,?,?)', [fullName, email, password])
}


module.exports = {selectUsers, registerUsers}
