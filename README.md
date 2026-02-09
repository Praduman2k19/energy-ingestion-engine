# Energy Ingestion & Analytics Backend

## Overview

This project is a backend service that collects energy-related data from electric vehicles and smart meters, stores it efficiently, and generates performance analytics. The system is designed to run continuously and handle a very large amount of data without slowing down.

The main purpose of the project is to monitor how much electricity is taken from the grid and how much of that electricity is actually delivered to vehicle batteries, and then derive useful insights from this data.

---

## How the Project Works

### 1. Data Sources

The system receives data every 60 seconds from two independent sources:

* **Smart Meters**: These report how much electrical energy is consumed from the grid.
* **Electric Vehicles**: These report battery-related information such as state of charge, energy delivered to the battery, and battery temperature.

Both sources send data independently. The system does not assume that meter data and vehicle data will always arrive at the same time.

---

### 2. Data Ingestion

Whenever data arrives, the backend immediately accepts and stores it.

The ingestion layer is intentionally kept simple:

* It validates the incoming data
* It writes the data to the database
* It does not perform heavy calculations or comparisons

This design ensures that the system can ingest data quickly even when thousands of devices are sending updates simultaneously.

---

### 3. Data Storage Design

To support both real-time access and long-term analysis, the system separates data into two categories.

#### Historical Data (Cold Data)

* Every incoming data point is stored as a new record
* No historical record is ever updated or deleted
* This creates a complete history of energy usage and vehicle behavior
* Historical data is mainly used for analytics and reporting

#### Live Data (Hot Data)

* For each vehicle, only the latest status is stored
* This includes the most recent battery percentage, delivered energy, and temperature
* This allows fast access to current vehicle information without scanning large historical tables

This separation keeps write operations fast while also enabling quick reads for current status.

---

### 4. Data Correlation

The system does not correlate smart meter data and vehicle data during ingestion.

Correlation is performed only when analytics are requested:

* Vehicle data is aggregated for a specific vehicle within a time window
* Meter data is aggregated for the same time window
* Energy consumed from the grid (AC) is compared with energy delivered to the battery (DC)

By delaying correlation to the analytics stage, the ingestion process remains lightweight and scalable.

---

### 5. Analytics Processing

The backend exposes an analytics endpoint that generates a 24-hour performance summary for a vehicle.

For a given vehicle, the system calculates:

* Total energy consumed from the grid
* Total energy delivered to the battery
* Charging efficiency ratio
* Average battery temperature

All analytics queries are restricted to a specific time range so that large datasets are never fully scanned.

---

### 6. Handling High Data Volume

The system is designed to handle data from more than 10,000 devices sending updates every minute. This results in approximately **14.4 million records per day**.

This scale is handled by:

* Using append-only writes for historical data
* Avoiding updates on large tables
* Keeping live data minimal and up to date
* Running time-bounded analytics queries

As data volume grows, the system continues to perform reliably without degradation.

---

## Running the Project

1. Start the database using Docker:

```bash
docker-compose up -d
```

2. Start the backend service:

```bash
npm run start:dev
```

The application will run on:

```
http://localhost:3000
```

---

## Summary

This project demonstrates how a backend system can efficiently ingest high-frequency telemetry data, store it using a scalable strategy, and generate meaningful analytics. The focus of the design is on simplicity, reliability, and the ability to handle very large data vo
