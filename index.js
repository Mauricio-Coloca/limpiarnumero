// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Esta línea es para que la API pueda entender los datos que le envías
app.use(express.json());

// --- Aquí empieza la función que hará la magia ---
app.get('/clean', (req, res) => {
    // 1. Recibir el número que enviaste por la URL
    let numeroOriginal = req.query.numero;

    // Si no enviaste un número, devolvemos un error amigable
    if (!numeroOriginal) {
        return res.status(400).json({ error: 'El parámetro "numero" es requerido. Ejemplo: ?numero=690,09' });
    }

    // 2. Aseguramos que el número sea texto y reemplazamos la ',' por un '.'
    let numeroConPunto = String(numeroOriginal).replace(',', '.');

    // 3. Convertimos ese texto a un número decimal
    let numeroFormateado = parseFloat(numeroConPunto);

    // 4. Si la conversión falla (por ejemplo, enviaste "ABC"), devolvemos un error
    if (isNaN(numeroFormateado)) {
        return res.status(400).json({ error: `El valor "${numeroOriginal}" no es un número válido.` });
    }

    // 5. Convertimos el número a entero (quita los decimales). Es lo que necesitas para COP.
    let numeroEntero = Math.floor(numeroFormateado);

    // 6. Devolvemos la respuesta lista para que la use Hilos
    res.json({
        original: numeroOriginal,
        numero_limpio: numeroEntero
    });
});

// Esta es la línea que pone la API a funcionar ¡no la borres!
app.listen(PORT, () => {
    console.log(`API funcionando en el puerto ${PORT}`);
});