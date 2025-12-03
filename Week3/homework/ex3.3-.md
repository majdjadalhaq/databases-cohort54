/* --- Example of SQL‑injection values --- */
name: `' OR '1'='1`
code: `' OR '1'='1`

/* --- Safe rewritten function (no SQL injection) --- */
```js
function getPopulation(countryTable, name, code, cb) {
  const sql = `SELECT Population FROM ?? WHERE Name = ? AND code = ?`;

  conn.query(sql, [countryTable, name, code], function (err, result) {
    if (err) return cb(err);
    if (result.length === 0) return cb(new Error("Not found"));
    cb(null, result[0].Population);
  });
}
,,,