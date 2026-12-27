# Ralentí

Sonido de motor para coches eléctricos, en el navegador. Sigue la velocidad por GPS. Gratis y sin registro.

- **Coches:** 17, del Escarabajo al Chiron, cada uno con su motor, su cambio y su corte
- **GPS:** ábrela en el navegador del coche, arranca en parado y acepta el permiso de ubicación
- **Prueba:** acelera y frena con los botones o con las flechas arriba y abajo

## Cómo funciona

`coches.js` tiene la ficha de cada coche, `cuadro.js` dibuja el cuadro de instrumentos e `index.html` hace el resto:

1. `SpeedTracker` suaviza y anticipa las lecturas GPS, que llegan más o menos una por segundo.
2. `Drivetrain` convierte la velocidad en revoluciones, marcha y carga.
3. `EngineDSP` sintetiza el sonido en un `AudioWorklet`: pulsos en el orden de encendido, resonancia de escape, admisión, turbo, compresor y petardeo. No usa grabaciones.

La velocidad se procesa en el navegador y no se envía a ningún servidor.

## En local

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Fuera de localhost, el GPS y el audio necesitan HTTPS.

## Aviso

Configúrala con el coche parado. La velocidad mostrada es aproximada: usa siempre la del coche.

Tipografía: [Saira](https://github.com/Omnibus-Type/Saira), con licencia SIL Open Font License 1.1, servida desde jsDelivr.

Fotos: Wikimedia Commons, enlazadas desde sus servidores. El autor y la licencia de cada una están en `coches.js` y en la propia página.

Sin relación con Tesla ni con los demás fabricantes. Los nombres solo identifican el coche en el que se inspira cada sonido.
