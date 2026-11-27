PIEZO-GUARD – Hardware Components

1. Components List

S.No.| Component| Quantity| Purpose
1| PZT-5H Piezoelectric Discs| 4| Capture vehicle vibrations and generate electrical energy
2| 1N5819 Schottky Diodes| 4| Convert AC into DC
3| 1F Supercapacitor Bank| 1 Bank| Store harvested energy
4| 3.3V LDO Regulator| 1| Provide regulated voltage
5| 3.3V Zener Clamper| 1| Protect against voltage fluctuations
6| IC 741 Op-Amp| 1| Buffer and condition signals
7| Active Bandpass Filter| 1 Circuit| Filter signals between 10–500 Hz
8| 12-bit SAR ADC| 1| Convert analog signals into digital data
9| ESP32| 1| Process vibration data
10| OLED Display| 1| Display system information and alerts
11| Breadboard & Jumper Wires| As required| Circuit assembly

2. Hardware Working

1. Piezoelectric discs capture vibrations produced by moving vehicles.
2. The bridge rectifier converts generated AC energy into DC.
3. The supercapacitor stores the harvested energy.
4. The Zener circuit provides voltage protection.
5. The op-amp and bandpass filter condition the vibration signals.
6. The ADC converts analog signals into digital data.
7. The ESP32 processes the data for further analysis.

3. Proposed Prototype Setup

The proposed prototype uses four PZT-5H piezoelectric discs arranged in parallel inside an acrylic housing beneath a rubber speed-breaker structure. It is designed to work with an analog circuit, ESP32 and OLED display.

4. Objective

To capture vehicle-induced vibrations, support energy harvesting and provide data for identifying possible axle-load anomalies and structural issues.
