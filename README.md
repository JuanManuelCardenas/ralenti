# Ralentí

Sonido de motor para coches eléctricos, en el navegador. Sigue la velocidad por GPS. Gratis y sin registro.

- **Motores:** V8, V12, bóxer de seis cilindros y eléctrico
- **GPS:** ábrela en el navegador del coche, arranca en parado y acepta el permiso de ubicación
- **Prueba:** acelera y frena con los botones o con las flechas arriba y abajo

## Cómo funciona

Todo está en `index.html`:

1. `SpeedTracker` suaviza y anticipa las lecturas GPS, que llegan más o menos una por segundo.
2. `Drivetrain` convierte la velocidad en revoluciones, marcha y carga.
3. `EngineDSP` sintetiza el sonido en un `AudioWorklet`: pulsos en el orden de encendido, resonancia de escape, admisión y petardeo. No usa grabaciones.

La velocidad se procesa en el navegador y no se envía a ningún servidor.

## En local

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Fuera de localhost, el GPS y el audio necesitan HTTPS.

## Aviso

Configúrala con el coche parado. La velocidad mostrada es aproximada: usa siempre la del coche.

Tipografía: [Saira](https://github.com/Omnibus-Type/Saira), con licencia SIL Open Font License 1.1, servida desde jsDelivr.
