PIEZO-GUARD – Project Details

1. Project Overview

PIEZO-GUARD is a smart road monitoring system designed to detect overloaded vehicle axles and possible hidden structural cracks in roads and bridges using piezoelectric sensors and Edge AI.

2. How It Works

1. PZT-5H piezoelectric discs capture vibrations produced by moving vehicles.
2. A Schottky bridge rectifier converts generated AC energy into DC.
3. A supercapacitor stores the harvested energy.
4. Zener protection and IC 741 filters condition the vibration signals.
5. A 12-bit SAR ADC converts analog signals into digital data.
6. FFT and a proposed TinyML 1D-CNN model analyse vibration patterns.
7. Wireless alerts can be transmitted using ESP-NOW or LoRa.

3. Key Features

- Self-powered energy harvesting concept.
- Vehicle vibration monitoring.
- Overloaded axle detection.
- Possible sub-surface crack identification.
- Analog and digital signal processing.
- Edge AI-based classification.
- Wireless alert system.

4. Technologies Used

- Piezoelectric Sensors
- ESP32
- 12-bit SAR ADC
- FFT Signal Processing
- TinyML (1D-CNN)
- ESP-NOW / LoRa

5. Proposed Detection Categories

- Normal Vehicle
- Overloaded Axle
- Sub-Surface Crack

6. Prototype Model

A tabletop prototype is proposed using four parallel PZT piezoelectric discs inside an acrylic housing under a rubber speed-breaker structure. It includes an analog circuit, ESP32 processing and an OLED display for alerts.

7. Project Goal

To develop a smart and energy-efficient monitoring system that can help identify vehicle load anomalies and possible structural issues in roads and bridges.
