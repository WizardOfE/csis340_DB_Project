/**
 * This file is dedicated to host all database components
 * We are connecting to a postgresSQL server
 */

const { Pool } = require('pg');
const { loadEnvFile } = require('node:process');

loadEnvFile();

const pgPool = new Pool({
    user: process.env.DB_USER,
	host: process.env.DB_HOST,
	database: process.env.DB_NAME,
	password: process.env.DB_PASSWORD,
	port: process.env.DB_PORT, 
	max: 50, 
	idleTimeoutMillis: 1000, 
	connectionTimeoutMillis: 6000
})

function pgGetPool() {
    return pgPool
}

async function pgGetConnection() {
	return pgPool.connect();
}

/**
 * delete an element from a table
 * @param {string} table name of table
 * @param {integer} id id of element to delete from cell
 */
async function delete_db_row(table, id){
    await pgGetPool().query(`DELETE FROM ${table} WHERE id = $1`, [id]);
}

/**
 * insert bulk data to a table
 * @param {string} table name of table to insert
 * @param {string} columns columns the data is inerted
 * @param {Array} data information to upload
 */
async function insert_db_row(table, columns, data) {
    // create query
    let query = `INSERT INTO ${table} ${columns} VALUES ${placeholder(data)}`
    console.log(query)

    // add data
    await pgGetPool().query(query, data.flat())
}

/**
 * this function is for creating nodejs 'pg' library placeholders for inserting data
 */

function placeholderFunction(array)
{
    const row = array.length
    const columns = array[0].length

    // main container to hold rows
    const stringify = [];
    let c = 1; // counter for incrementing

    // read each row
    for (let j = 0; j < row; j++) {
        // hold the content ($1) for each column
        let inner_layer = []

        // iterate each column
        for (let i = 0; i < columns; i++)
        {
            // add the placeholder to array
            inner_layer.push(`$${c++}`)
        }

        // join the array and add the parentheses to build a row
        let built = "(" + inner_layer.join(",") + ")";
        // add row to main container
        stringify.push(built)
    }

    // create the final result
    // join and add parentheses
    let result = stringify.join(',')

    return result;
}


module.exports = {
    pgGetPool,
	pgGetConnection,
	delete_db_row,
	insert_db_row,
    placeholderFunction
}