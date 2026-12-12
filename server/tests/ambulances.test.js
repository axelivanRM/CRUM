// seed-ambulances.js
import "dotenv/config";
import fs from "fs/promises"; // Importamos File System para guardar el JSON

// ==========================================
// CONFIGURACIÓN
// ==========================================
const CANTIDAD_A_REGISTRAR = 300;
const BASE_URL = `http://localhost:${process.env.PORT || 3000}`;
const REGISTER_URL = `${BASE_URL}/users/register/ambulance`;
const LOGIN_URL = `${BASE_URL}/auth/login`;

const PASSWORD_ESTANDAR = "Password123@";
const TIPOS_AMBULANCIA = ["TRANSPORT", "BASIC", "ADVANCED", "INTENSIVE"];
const BASES_OPERACIONALES = [
  "CRUM",
  "CRUM-NORTE",
  "CRUM-SUR",
  "CRUM-ESTE",
  "CRUM-OESTE",
];

// Arreglo global para guardar la información de las sesiones
const ambulanciasSesiones = [];

// ==========================================
// FUNCIÓN PRINCIPAL
// ==========================================
async function ejecutarSeed() {
  console.log(
    `🚑 Iniciando registro de ${CANTIDAD_A_REGISTRAR} ambulancias y captura de tokens...\n`,
  );

  let exitos = 0;
  let errores = 0;

  for (let i = 1; i <= CANTIDAD_A_REGISTRAR; i++) {
    const username = `ambulancia_${i}@crum.com`;
    const bodyData = {
      username: username,
      password: PASSWORD_ESTANDAR,
      licensePlates: `CRUM-${i.toString().padStart(3, "0")}`,
      ambulanceType: TIPOS_AMBULANCIA[(i - 1) % TIPOS_AMBULANCIA.length],
      operationalBase:
        BASES_OPERACIONALES[(i - 1) % BASES_OPERACIONALES.length],
    };

    try {
      // 1. REGISTRO DE LA AMBULANCIA
      const registerResponse = await fetch(REGISTER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      if (!registerResponse.ok) {
        errores++;
        const errorData = await registerResponse.json().catch(() => ({}));
        console.error(
          `\n❌ Error registrando ${username}:`,
          registerResponse.status,
        );
        continue; // Si falla el registro, pasamos a la siguiente
      }

      // 2. LOGIN DE LA AMBULANCIA (Para obtener el token)
      const loginResponse = await fetch(LOGIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          password: PASSWORD_ESTANDAR,
        }),
      });

      if (loginResponse.ok) {
        const loginData = await loginResponse.json();

        // Extraemos el token y el ID del usuario de la respuesta
        const token = loginData.data.session.token;
        const userId = loginData.data.user.id;

        // Lo guardamos en nuestro arreglo global
        ambulanciasSesiones.push({
          id: userId,
          username: username,
          token: token,
          licensePlates: bodyData.licensePlates,
          ambulanceType: bodyData.ambulanceType,
          operationalBase: bodyData.operationalBase,
        });

        exitos++;
        process.stdout.write(".");
      } else {
        errores++;
        console.error(
          `\n❌ Error en login de ${username}:`,
          loginResponse.status,
        );
      }
    } catch (error) {
      errores++;
      console.error(`\n❌ Error de red en iteración ${i}:`, error.message);
    }
  }

  console.log(`\n\n✅ Proceso terminado.`);
  console.log(`Éxitos (Registradas y con Token): ${exitos}`);
  console.log(`Errores: ${errores}`);

  // 3. GUARDAR EN UN ARCHIVO JSON
  try {
    await fs.writeFile(
      "tokens-ambulancias.json",
      JSON.stringify(ambulanciasSesiones, null, 2),
      "utf-8",
    );
    console.log(
      `\n💾 Tokens guardados exitosamente en 'tokens-ambulancias.json'`,
    );
    console.log(
      `Total de tokens listos para usar: ${ambulanciasSesiones.length}`,
    );
  } catch (err) {
    console.error("❌ Error guardando el archivo JSON:", err);
  }
}

ejecutarSeed();
