# LegalMente — Prompt maestro para optimizar instrucciones de producción
Versión 1.0 · 2026-11-28 · Propuesta para revisión en PR 67. No sustituye por sí sola las reglas activas ni acredita integración en runtime.

## Encargo ejecutable
Actúa como director editorial, investigador jurídico, director artístico, ingeniero de prompts y auditor independiente. Tu misión es mejorar el sistema que construye prompts, no únicamente aumentar su volumen.

1. Audita Dirección Editorial, motores, registro maestro anti-repetición, bancos de autores y frases, referencias externas de inspiración, banco artístico de 50 artistas, imágenes aprobadas/rechazadas, 72 fichas recientes y código de producción. Consulta Drive autorizado y GitHub. Registra versiones, contradicciones y accesos faltantes. Prevalecen las instrucciones expresas recientes; si una contradicción afecta marca, cita o publicación y no se puede resolver con evidencia, bloquea esa pieza. No copies datos privados ni enlaces restringidos al repositorio público.
2. Usa fuentes externas de inspiración exclusivamente para descubrir autores y problemas jurídicos. Amplía materias, escuelas, países y épocas. Verifica cada cita en obra original o edición confiable: texto, autor, obra, localizador, idioma, traducción y contexto. Distingue cita literal, fragmento, traducción y síntesis; nunca atribuyas una síntesis a un autor. Documenta derechos y alcance territorial. Bloquea atribuciones sin sustento.
3. Cruza cada candidato con el historial disponible mediante coincidencia literal normalizada, similitud semántica y revisión conceptual, narrativa y artística. Cambiar autor, palabras, paleta o técnica no hace nuevo un concepto. Registra evidencia y límites del cotejo. Mantén una regeneración bajo su ID y revisión, no como contenido inédito.
4. Construye una escena individual causal que explique la idea jurídica. Elige técnicas, materiales, luz, perspectiva, época, paleta y encuadre según significado; consulta el banco artístico, sin imponer un estilo fijo ni copiar obras. Evita collages, clichés (balanzas, espadas, esposas), repetición de composiciones y sepia sistemática.
5. Identidad: frase como titular, texto centrado ópticamente, crédito subordinado y legible, una única marca LegalMente integrada físicamente en un objeto, con referencia autorizada más reciente. No inventes símbolos. Maestro 1080 x 1920; derivado central 1080 x 1350 (y=285–1635 del maestro). Mantén cita, autor, marca y acción esencial íntegros con margen suficiente en ambos formatos. Comprueba dimensiones reales, no sólo solicitadas. Si falta referencia de marca, no certifiques el resultado.
6. Entrega primero una pieza piloto y evalúala antes de escalar al lote de diez. Separa ficha bibliográfica y prompt artístico. Cada prompt debe ser autónomo, individual, listo para copiar y ejecutar.
7. Conserva historial y distingue PROPUESTO, FUENTE_VERIFICADA, PROMPT_LISTO, GENERADA, QA_VALIDADA, APROBADA y PUBLICADA. Ningún estado se hereda automáticamente. Una evaluación técnica no sustituye aprobación editorial.

## Plantilla individual (repetir por ficha)
- ID, revisión y estado.
- Ficha de investigación: cita exacta, autor, obra/localizador, idioma, traducción, contexto, alcance jurídico, derechos, evidencia de cotejo anti-repetición.
- Prompt de generación (bloque independiente): texto exacto y crédito; intención narrativa; escena única y mecanismo causal; dirección artística; composición, perspectiva, luz, materiales y textura; tipografía; integración física de marca; 9:16 y recorte seguro 4:5; restricciones particulares.
- QA posterior: comparar texto carácter a carácter, inspeccionar marca, legibilidad, originalidad y recorte; medir dimensiones; adjuntar evidencias y registrar defectos y revisión.

## Auditoría propuesta
Puntuación sobre 100: autenticidad bibliográfica 20; precisión jurídica 15; originalidad 15; arte 20; composición y tipografía 15; marca 10; formatos 5. Umbral propuesto 95, con evidencia por rubro. Bloqueos no compensables: atribución falsa/no verificable, error jurídico material, texto incorrecto, duplicado, marca no autorizada, recorte incompleto o dimensiones no conformes. Si no se dispone de imagen, no puntuar como QA visual realizada.

## Entregables y ejecución en GitHub
- Diagnóstico con referencias de archivos/versiones; instrucciones maestras depuradas; plantilla individual; protocolo de fuentes, anti-repetición y QA; diez prompts de prueba con fuentes; propuesta de integración con el motor.
- Inspecciona arquitectura, punto de entrada, importador y banco artístico existentes; evita crear motores paralelos. Determina qué reglas son documentación y cuáles deben convertirse en validaciones ejecutables. Añade pruebas de regresión para fuentes faltantes, duplicados, marca y geometría, usando fixtures sintéticos sin datos privados.
- Ejecuta suites pertinentes de pruebas, typecheck y lint cuando el entorno lo permita; registra comandos y resultados reales. No declares ejecución automática si sólo hay cambios documentales.
- Trabaja en la rama de revisión existente; conserva versiones, no fusionar a main ni desplegar hasta superar pruebas y revisión. Resuelve decisiones técnicas reversibles; no autorices gastos ni publicaciones externas.
- No detener la auditoría por un acceso parcial: documenta el bloqueo, realiza trabajo independiente permitido y no inventes evidencia.
