import React, { useState } from "react";
import {
  IonApp,
  IonContent,
  IonInput,
  IonButton,
  IonCard,
  IonCardContent,
  IonText,
} from "@ionic/react";
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

// Función para elegir fondo según clima
const getBackground = (desc: string | null) => {
  if (!desc) return "linear-gradient(to bottom, #2980b9, #6dd5fa)"; // Azul default
  if (desc.includes("nube")) return "linear-gradient(to bottom, #bdc3c7, #2c3e50)";
  if (desc.includes("lluvia") || desc.includes("lluvioso"))
    return "linear-gradient(to bottom, #4e54c8, #8f94fb)";
  if (desc.includes("sol") || desc.includes("claro")) return "linear-gradient(to bottom, #f6d365, #fda085)";
  return "linear-gradient(to bottom, #89f7fe, #66a6ff)";
};

// Función para ícono de clima
const getWeatherIcon = (desc: string | null) => {
  if (!desc) return "🌤";
  if (desc.includes("nube")) return "☁️";
  if (desc.includes("lluvia") || desc.includes("lluvioso")) return "🌧";
  if (desc.includes("sol") || desc.includes("claro")) return "☀️";
  return "🌈";
};

const App: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<{ temp: number; desc: string } | null>(
    null
  );
  const [error, setError] = useState("");

  const API_KEY = "a28af310d11bf302138efbb5e9608586"; // Reemplaza con tu clave de OpenWeatherMap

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
    } catch {
      setWeather(null);
      setError("Error al conectar con la API.");
    }
  };

  return (
    <IonApp>
      <IonContent
        fullscreen
        className="ion-padding"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          transition: "background 0.5s ease",
          background: getBackground(weather?.desc || null),
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            textAlign: "center",
            padding: "30px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              marginBottom: "25px",
              color: "#1e3a8a",
              fontWeight: "bold",
              fontSize: "28px",
            }}
          >
            {getWeatherIcon(weather?.desc || null)} Visor de Clima
          </h1>

          <IonInput
            placeholder="Ingresa una ciudad"
            value={city}
            onIonChange={(e) => setCity(e.detail.value!)}
            style={{
              marginBottom: "20px",
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />

          <IonButton
            expand="block"
            onClick={fetchWeather}
            style={{
              marginBottom: "25px",
              background: "#1e3a8a",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Consultar Clima
          </IonButton>

          {weather && (
            <IonCard
              style={{
                background: "#a5d8ff",
                borderRadius: "15px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                transition: "transform 0.3s ease",
              }}
            >
              <IonCardContent>
                <IonText>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "32px",
                      fontWeight: "bold",
                    }}
                  >
                    {weather.temp}°C
                  </h2>
                  <p
                    style={{
                      margin: "10px 0",
                      textTransform: "capitalize",
                      fontSize: "20px",
                      fontWeight: "500",
                    }}
                  >
                    {weather.desc}
                  </p>
                  <div
                    style={{
                      fontSize: "50px",
                      animation: "bounce 1s infinite",
                    }}
                  >
                    {getWeatherIcon(weather.desc)}
                  </div>
                </IonText>
              </IonCardContent>
            </IonCard>
          )}

          {error && (
            <IonText color="danger">
              <p
                style={{
                  marginTop: "10px",
                  fontWeight: "bold",
                }}
              >
                {error}
              </p>
            </IonText>
          )}
        </div>
      </IonContent>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </IonApp>
  );
};

export default App;
