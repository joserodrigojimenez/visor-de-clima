import React, { useState } from "react";
import { IonPage, IonContent, IonInput, IonButton, IonText } from "@ionic/react";

const Tab1: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<{ temp: number; desc: string } | null>(null);
  const [error, setError] = useState("");

  const API_KEY = "a28af310d11bf302138efbb5e9608586";// Reemplaza con tu API Key

  const fetchWeather = async () => {
    try {
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      const data = await res.json();
      if (res.ok) {
        setWeather({
          temp: data.main.temp,
          desc: data.weather[0].description,
        });
      } else {
        setWeather(null);
        setError("Ciudad no encontrada. Intenta de nuevo.");
      }
    } catch (err) {
      setError("Error al conectar con la API.");
      setWeather(null);
    }
  };

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <h1>🌎 Visor de Clima</h1>
        <IonInput
          placeholder="Ingresa una ciudad"
          value={city}
          onIonChange={(e) => setCity(e.detail.value!)}
        />
        <IonButton expand="block" onClick={fetchWeather}>
          Consultar Clima
        </IonButton>

        {weather && (
          <IonText>
            <h2>🌡 {weather.temp}°C</h2>
            <p>{weather.desc}</p>
          </IonText>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
